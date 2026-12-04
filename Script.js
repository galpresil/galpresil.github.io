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

// Accordion for Projects (only one open at a time)
function toggleProject(headerElement) {
    const card = headerElement.parentElement;
    const isOpening = !card.classList.contains('active');

    document.querySelectorAll('.project-card.active').forEach(openCard => {
        openCard.classList.remove('active');
    });

    if (isOpening) {
        card.classList.add('active');

        // Reset carousel to first slide when card is opened
        const firstRadio = card.querySelector('input[type="radio"]');
        if (firstRadio) {
            firstRadio.checked = true;
        }
    }
}

// Zoom Modal Logic (with Carousel Navigation)
let modalCarousel = null;
let modalSlides = [];
let modalIndex = 0;

function openModal(src) {
    const modal = document.getElementById('imgModal');
    const modalImg = document.getElementById('modalImg');
    const prevBtn = document.getElementById('modalPrev');
    const nextBtn = document.getElementById('modalNext');

    const matchingImg = Array.from(document.querySelectorAll('.carousel img'))
        .find(img => img.getAttribute('src') === src);

    modalCarousel = matchingImg ? matchingImg.closest('.carousel') : null;
    modalSlides = modalCarousel
        ? Array.from(modalCarousel.querySelectorAll('.carousel-image img')).map(img => img.getAttribute('src'))
        : [src];
    modalIndex = Math.max(0, modalSlides.indexOf(src));

    const hasMultiple = modalSlides.length > 1;
    if (prevBtn) prevBtn.style.display = hasMultiple ? 'flex' : 'none';
    if (nextBtn) nextBtn.style.display = hasMultiple ? 'flex' : 'none';

    modal.classList.add('open');
    modalImg.src = modalSlides[modalIndex];
}

function navigateModal(step) {
    if (modalSlides.length < 2) return;
    modalIndex = (modalIndex + step + modalSlides.length) % modalSlides.length;

    const modalImg = document.getElementById('modalImg');
    modalImg.src = modalSlides[modalIndex];

    // Sync underlying carousel radio input
    if (modalCarousel) {
        const radios = modalCarousel.querySelectorAll('input[type="radio"]');
        if (radios[modalIndex]) {
            radios[modalIndex].checked = true;
        }
    }
}

function closeModal() {
    const modal = document.getElementById('imgModal');
    const modalImg = document.getElementById('modalImg');
    modal.classList.remove('open');
    modalImg.src = '';
    modalCarousel = null;
    modalSlides = [];
}

// Close modal when clicking outside the image, plus keyboard & swipe navigation
(function() {
    const modal = document.getElementById('imgModal');
    if (!modal) return;

    modal.addEventListener('click', function(e) {
        if (e.target === this) closeModal();
    });

    document.addEventListener('keydown', function(e) {
        if (!modal.classList.contains('open')) return;
        if (e.key === 'Escape') closeModal();
        else if (e.key === 'ArrowLeft') navigateModal(-1);
        else if (e.key === 'ArrowRight') navigateModal(1);
    });

    let startX = 0;
    let startY = 0;
    modal.addEventListener('touchstart', function(e) {
        if (e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }, { passive: true });

    modal.addEventListener('touchend', function(e) {
        if (e.changedTouches.length !== 1) return;
        const diffX = e.changedTouches[0].clientX - startX;
        const diffY = e.changedTouches[0].clientY - startY;
        if (Math.abs(diffX) < 40 || Math.abs(diffX) < Math.abs(diffY)) return;
        navigateModal(diffX < 0 ? 1 : -1);
    }, { passive: true });
})();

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

    // Deep-linking to specific projects, category filters, or sections via URL hash
    function handleDeepLink() {
        const rawHash = decodeURIComponent(window.location.hash.replace(/^#/, ''));
        if (!rawHash) return;

        // Category deep links: #projects-ai, #projects-bi, #projects-web
        if (rawHash.startsWith('projects-')) {
            const category = rawHash.replace('projects-', '').toLowerCase();
            const targetFilterBtn = document.querySelector(`.project-filters .filter-btn[data-filter="${category}"]`);
            const projectsSection = document.getElementById('projects');
            if (targetFilterBtn) {
                targetFilterBtn.click();
                if (projectsSection) projectsSection.scrollIntoView({ behavior: 'smooth' });
                return;
            }
        }

        // Case-insensitive lookup for section or project card ID
        const target = document.getElementById(rawHash)
            || document.getElementById(rawHash.toLowerCase());
        if (!target) return;

        if (target.classList.contains('project-card')) {
            // Ensure All filter is active so the card isn't hidden
            const allBtn = document.querySelector('.project-filters .filter-btn[data-filter="all"]');
            if (allBtn) allBtn.click();

            // Close other cards and open the linked project card
            document.querySelectorAll('.project-card.active').forEach(c => c.classList.remove('active'));
            target.classList.add('active');
            const firstRadio = target.querySelector('input[type="radio"]');
            if (firstRadio) firstRadio.checked = true;
        }

        setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
    }

    handleDeepLink();
    window.addEventListener('hashchange', handleDeepLink);
});

// Draggable Stickers
document.addEventListener('DOMContentLoaded', function() {
    const stickers = document.querySelectorAll('.draggable-sticker');
    let topZ = 35;

    stickers.forEach(sticker => {
        let isDragging = false;
        let startX = 0;
        let startY = 0;
        let offsetX = 0;
        let offsetY = 0;

        function applyTransform(scale) {
            const scalePart = scale && scale !== 1 ? ` scale(${scale})` : '';
            sticker.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0) rotate(var(--rot, 0deg))${scalePart}`;
        }

        sticker.addEventListener('mouseenter', function() {
            if (!isDragging) applyTransform(1.06);
        });

        sticker.addEventListener('mouseleave', function() {
            if (!isDragging) applyTransform(1);
        });

        sticker.addEventListener('pointerdown', function(e) {
            if (e.button && e.button !== 0) return;
            isDragging = true;
            startX = e.clientX - offsetX;
            startY = e.clientY - offsetY;
            topZ += 1;
            sticker.style.zIndex = topZ;
            sticker.classList.add('is-dragging');
            applyTransform(1.1);
            sticker.setPointerCapture(e.pointerId);
            e.preventDefault();
        });

        sticker.addEventListener('pointermove', function(e) {
            if (!isDragging) return;
            offsetX = e.clientX - startX;
            offsetY = e.clientY - startY;
            applyTransform(1.1);
        });

        function endDrag(e) {
            if (!isDragging) return;
            isDragging = false;
            sticker.classList.remove('is-dragging');
            applyTransform(1);
            if (e && e.pointerId !== undefined && sticker.hasPointerCapture(e.pointerId)) {
                sticker.releasePointerCapture(e.pointerId);
            }
        }

        sticker.addEventListener('pointerup', endDrag);
        sticker.addEventListener('pointercancel', endDrag);
    });
});
