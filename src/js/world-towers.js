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

// Scroll Animations
gsap.from('.overview-content h2', {
    scrollTrigger: {
        trigger: '.overview-content h2',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 50,
    duration: 1
});

gsap.from('.lead-text', {
    scrollTrigger: {
        trigger: '.lead-text',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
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
        toggleActions: 'play none none reverse'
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
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 30,
    duration: 0.8,
    stagger: 0.1
});

// Design Details Animation
gsap.from('.detail-card', {
    scrollTrigger: {
        trigger: '.details-grid',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    x: -30,
    duration: 0.8,
    stagger: 0.2
});

// Testimonial Animation
gsap.from('.testimonial-content', {
    scrollTrigger: {
        trigger: '.testimonial-section',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 30,
    duration: 1
});

// Contact CTA Animation
gsap.from('.contact-section h2, .contact-section p', {
    scrollTrigger: {
        trigger: '.contact-section',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 30,
    duration: 0.8,
    stagger: 0.2
});

gsap.from('.cta-buttons a', {
    scrollTrigger: {
        trigger: '.cta-buttons',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 20,
    duration: 0.6,
    stagger: 0.2,
    onComplete: function() {
        // Ensure buttons are visible after animation
        gsap.set('.cta-buttons a', {opacity: 1, clearProps: 'all'});
    }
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