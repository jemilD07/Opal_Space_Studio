// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// Hero Section Animations
gsap.from('.project-category', {
    opacity: 0,
    y: 30,
    duration: 1,
    delay: 0.5
});

gsap.from('.hero-header h1', {
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 0.8
});

gsap.from('.header-line', {
    width: 0,
    duration: 1,
    delay: 1.2
});

gsap.from('.project-tagline', {
    opacity: 0,
    y: 30,
    duration: 1,
    delay: 1.4
});

gsap.from('.project-details', {
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 1.6
});

// Overview Section Animations
gsap.from('.overview-content h2', {
    scrollTrigger: {
        trigger: '.overview-content h2',
        start: 'top 80%',
        toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 50,
    duration: 1
});

gsap.from('.lead-text', {
    scrollTrigger: {
        trigger: '.lead-text',
        start: 'top 80%',
        toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 30,
    duration: 1
});

// Feature Cards Animation
gsap.from('.feature-card', {
    scrollTrigger: {
        trigger: '.features-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 50,
    duration: 0.8,
    stagger: 0.2
});

// Spaces Gallery Animation
gsap.from('.space-card', {
    scrollTrigger: {
        trigger: '.spaces-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 30,
    duration: 0.8,
    stagger: 0.2
});

// Contact Section Animation
gsap.from('.contact-content .container', {
    scrollTrigger: {
        trigger: '.contact-content',
        start: 'top 80%',
        toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 30,
    duration: 1
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        heroVideo.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});