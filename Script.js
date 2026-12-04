// Show brand after scrolling past main title
const brand = document.querySelector('.brand');
window.addEventListener('scroll', function() {
    if (window.scrollY > 280) { // Adjust pixel value if needed based on hero height
        brand.classList.add('visible');
    } else {
        brand.classList.remove('visible');
    }
});

// Copy Link Toast
const copyBtn = document.getElementById('copy-website-link');
const copyToast = document.getElementById('copy-toast');

if (copyBtn) {
  copyBtn.addEventListener('click', function(e) {
    e.preventDefault();
    navigator.clipboard.writeText('https://galpresil.github.io/').then(function() {
      copyToast.classList.add('show');
      setTimeout(() => { copyToast.classList.remove('show'); }, 1500);
    });
  });
}

// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('nav ul');
const menuLinks = document.querySelectorAll('nav ul a');

toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
});

menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('open');
    });
});

// Accordion for Projects
function toggleProject(headerElement) {
    const card = headerElement.parentElement;
    card.classList.toggle('active');
    
    // Reset carousel to first slide when card is opened
    if (card.classList.contains('active')) {
        const firstRadio = card.querySelector('input[type="radio"]');
        if (firstRadio) {
            firstRadio.checked = true;
        }
    }
}

// Zoom Modal Logic
function openModal(src) {
    const modal = document.getElementById('imgModal');
    const modalImg = document.getElementById('modalImg');
    modal.classList.add('open');
    modalImg.src = src;
}

function closeModal() {
    const modal = document.getElementById('imgModal');
    const modalImg = document.getElementById('modalImg');
    modal.classList.remove('open');
    modalImg.src = '';
}

// Close modal when clicking outside the image
document.getElementById('imgModal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
});

// Typewriter
document.addEventListener('DOMContentLoaded', function() {
    var text = "Hi, I'm Gal Presil";
    var i = 0;
    function typeWriter() {
        if (i <= text.length) {
            document.getElementById("typewriter").textContent = text.substring(0, i);
            i++;
            setTimeout(typeWriter, 120);
        }
    }
    typeWriter();
});

// Touch Swipe Support for Carousels (mobile)
document.addEventListener('DOMContentLoaded', function() {
    const carousels = document.querySelectorAll('.carousel');

    carousels.forEach(carousel => {
        let startX = 0;
        let startY = 0;

        carousel.addEventListener('touchstart', function(e) {
            if (e.touches.length !== 1) return;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });

        carousel.addEventListener('touchend', function(e) {
            if (e.changedTouches.length !== 1) return;
            const diffX = e.changedTouches[0].clientX - startX;
            const diffY = e.changedTouches[0].clientY - startY;

            // Only handle deliberate horizontal swipes
            if (Math.abs(diffX) < 40 || Math.abs(diffX) < Math.abs(diffY)) return;

            const inputs = carousel.querySelectorAll('input[type="radio"]');
            if (inputs.length < 2) return;

            const checkedIndex = Array.from(inputs).findIndex(input => input.checked);
            if (checkedIndex === -1) return;

            const nextIndex = diffX < 0
                ? (checkedIndex + 1) % inputs.length
                : (checkedIndex - 1 + inputs.length) % inputs.length;

            inputs[nextIndex].checked = true;
        }, { passive: true });
    });
});

// Project Category Filters (Single-select)
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.project-filters .filter-btn');
    const projectCards = document.querySelectorAll('.projects-container .project-card');

    if (!filterButtons.length) return;

    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const selected = this.dataset.filter;

            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            projectCards.forEach(card => {
                if (selected === 'all') {
                    card.classList.remove('hidden-by-filter');
                } else {
                    const cardCategories = (card.dataset.categories || '').split(/\s+/).filter(Boolean);
                    card.classList.toggle('hidden-by-filter', !cardCategories.includes(selected));
                }
            });
        });
    });
});
