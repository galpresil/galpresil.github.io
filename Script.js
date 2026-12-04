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

// Project Category Filters (All + Multi-select)
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.project-filters .filter-btn');
    const allBtn = document.querySelector('.project-filters .filter-btn[data-filter="all"]');
    const projectCards = document.querySelectorAll('.projects-container .project-card');

    if (!filterButtons.length || !allBtn) return;

    function updateProjectsVisibility() {
        const activeCategories = Array.from(filterButtons)
            .filter(btn => btn.dataset.filter !== 'all' && btn.classList.contains('active'))
            .map(btn => btn.dataset.filter);

        if (activeCategories.length === 0) {
            allBtn.classList.add('active');
            projectCards.forEach(card => card.classList.remove('hidden-by-filter'));
            return;
        }

        allBtn.classList.remove('active');
        projectCards.forEach(card => {
            const cardCategories = (card.dataset.categories || '').split(/\s+/).filter(Boolean);
            const matches = activeCategories.some(cat => cardCategories.includes(cat));
            card.classList.toggle('hidden-by-filter', !matches);
        });
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.dataset.filter === 'all') {
                filterButtons.forEach(b => b.classList.remove('active'));
                allBtn.classList.add('active');
            } else {
                this.classList.toggle('active');
            }
            updateProjectsVisibility();
        });
    });
});
