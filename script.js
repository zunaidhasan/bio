// Header scroll effect
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Scroll reveal animation
const revealElements = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < triggerBottom) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const mobileOverlay = document.getElementById('mobileOverlay');
const body = document.body;

if (menuToggle && mobileOverlay) {
    menuToggle.addEventListener('click', () => {
        const isOpen = mobileOverlay.classList.contains('active');
        mobileOverlay.classList.toggle('active');
        body.style.overflow = isOpen ? 'auto' : 'hidden'; // Prevent scroll when menu is open

        // Change icon
        const icon = menuToggle.querySelector('i');
        if (isOpen) {
            icon.setAttribute('data-lucide', 'menu');
        } else {
            icon.setAttribute('data-lucide', 'x');
        }
        lucide.createIcons();
    });
}

// Scroll Spy: Highlight active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navElements = document.querySelectorAll('.nav-links a, .mobile-nav-links a');

const scrollSpy = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120; // Adjusted offset for spy
        const sectionId = current.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navElements.forEach(nav => {
                nav.classList.remove('active');
                if (nav.getAttribute('href') === '#' + sectionId) {
                    nav.classList.add('active');
                }
            });
        }
    });
};

window.addEventListener('scroll', scrollSpy);
window.addEventListener('load', scrollSpy);

// Close mobile menu when clicking a link
const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileOverlay.classList.remove('active');
        body.style.overflow = 'auto';
        const icon = menuToggle.querySelector('i');
        icon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);

        if (target) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = target.offsetTop - (headerHeight + 20);

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});
