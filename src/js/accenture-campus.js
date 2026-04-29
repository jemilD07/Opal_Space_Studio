// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// Hero Section Animations
function initHeroAnimations() {
    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

    tl.from(".project-category", {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.5
    })
    .from("h1", {
        y: 50,
        opacity: 0,
        duration: 1
    }, "-=0.5")
    .from(".header-line", {
        scaleX: 0,
        duration: 1
    }, "-=0.5")
    .from(".project-tagline", {
        y: 30,
        opacity: 0,
        duration: 1
    }, "-=0.5")
    .from(".project-details", {
        y: 30,
        opacity: 0,
        duration: 1
    }, "-=0.3")
    .from(".scroll-indicator", {
        y: 30,
        opacity: 0,
        duration: 1
    }, "-=0.3");
}

// Scroll Animations
function initScrollAnimations() {
    // Overview Section
    gsap.from(".overview-content h2", {
        scrollTrigger: {
            trigger: ".campus-overview",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 50,
        opacity: 0,
        duration: 1
    });

    gsap.from(".lead-text", {
        scrollTrigger: {
            trigger: ".lead-text",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 30,
        opacity: 0,
        duration: 1
    });

    // Feature Cards
    gsap.from(".feature-card", {
        scrollTrigger: {
            trigger: ".features-grid",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2
    });

    // Spaces Gallery
    gsap.from(".space-card", {
        scrollTrigger: {
            trigger: ".spaces-gallery",
            start: "top 70%",
            toggleActions: "play none none none"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2
    });

    // Design Details Section
    gsap.from(".design-details h2", {
        scrollTrigger: {
            trigger: ".design-details",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 50,
        opacity: 0,
        duration: 1
    });

    gsap.from(".detail-card", {
        scrollTrigger: {
            trigger: ".details-grid",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.2
    });

    // Testimonial Section
    gsap.from(".testimonial-content h2", {
        scrollTrigger: {
            trigger: ".testimonial-section",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 30,
        opacity: 0,
        duration: 1
    });

    gsap.from(".testimonial-text", {
        scrollTrigger: {
            trigger: ".testimonial-text",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        scale: 0.9,
        opacity: 0,
        duration: 1.2
    });

    gsap.from([".testimonial-author", ".testimonial-role"], {
        scrollTrigger: {
            trigger: ".testimonial-author",
            start: "top 90%",
            toggleActions: "play none none none"
        },
        y: 20,
        opacity: 0,
        duration: 1,
        stagger: 0.2
    });
}

// Smooth Scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}

// Parallax Effect
function initParallax() {
    gsap.fromTo(".hero-image", 
        { yPercent: -10 },
        {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
                trigger: ".project-hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        }
    );
}

// Initialize all animations
document.addEventListener('DOMContentLoaded', () => {
    initHeroAnimations();
    initScrollAnimations();
    initSmoothScroll();
    initParallax();
});