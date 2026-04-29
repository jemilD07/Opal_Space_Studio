// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Hero Section Animations
gsap.from('.hero-content h1', {
    y: 100,
    opacity: 0,
    duration: 1.2,
    ease: 'power4.out'
});

gsap.from('.hero-subtitle', {
    y: 50,
    opacity: 0,
    duration: 1.2,
    delay: 0.3,
    ease: 'power4.out'
});

gsap.from('.cta-button', {
    y: 30,
    opacity: 0,
    duration: 1,
    delay: 0.6,
    ease: 'power4.out'
});

// Featured Projects Animations
gsap.from('.featured-projects h2', {
    scrollTrigger: {
        trigger: '.featured-projects',
        start: 'top 80%',
    },
    y: 50,
    opacity: 0,
    duration: 1
});

gsap.from('.project-card', {
    scrollTrigger: {
        trigger: '.project-grid',
        start: 'top 80%',
    },
    y: 100,
    opacity: 0,
    duration: 1,
    stagger: 0.2
});

// Design Philosophy Animations
gsap.from('.philosophy-content', {
    scrollTrigger: {
        trigger: '.design-philosophy',
        start: 'top 70%',
    },
    x: -100,
    opacity: 0,
    duration: 1.2
});

gsap.from('.philosophy-image', {
    scrollTrigger: {
        trigger: '.design-philosophy',
        start: 'top 70%',
    },
    x: 100,
    opacity: 0,
    duration: 1.2
});

// Stats Counter Animation
const stats = document.querySelectorAll('.stat-number');
stats.forEach(stat => {
    const value = stat.textContent;
    const endValue = parseInt(value);
    
    gsap.from(stat, {
        scrollTrigger: {
            trigger: stat,
            start: 'top 80%',
        },
        textContent: 0,
        duration: 2,
        ease: 'power1.out',
        snap: { textContent: 1 },
        stagger: {
            each: 0.2,
        },
        onUpdate: function() {
            stat.textContent = Math.round(this.targets()[0].textContent) + '+';
        }
    });
});

// Services Animation
gsap.from('.service-box', {
    scrollTrigger: {
        trigger: '.services-preview',
        start: 'top 70%',
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            gsap.to(window, {
                duration: 1,
                scrollTo: {
                    y: target,
                    offsetY: 100
                },
                ease: 'power2.inOut'
            });
        }
    });
});

// Parallax Effect for Hero Background
gsap.to('.hero-background', {
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
    },
    y: '30%',
    ease: 'none'
});

// Magnetic Button Effect
document.querySelectorAll('.magnetic').forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const bounds = button.getBoundingClientRect();
        const x = e.clientX - bounds.left - bounds.width / 2;
        const y = e.clientY - bounds.top - bounds.height / 2;
        
        gsap.to(button, {
            duration: 0.6,
            x: x * 0.3,
            y: y * 0.3,
            ease: 'power2.out'
        });
    });

    button.addEventListener('mouseleave', () => {
        gsap.to(button, {
            duration: 0.6,
            x: 0,
            y: 0,
            ease: 'elastic.out(1, 0.3)'
        });
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');

    const revealOnScroll = () => {
        scrollRevealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementTop < windowHeight * 0.85) {
                element.classList.add('visible');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check
});

// Intro Animation
document.addEventListener('DOMContentLoaded', () => {
    const intro = document.querySelector('.intro-animation');
    const introContent = document.querySelector('.intro-content');
    const logoContainer = document.querySelector('.logo-container');
    const brandContainer = document.querySelector('.brand-container');

    const tl = gsap.timeline();

    // Initial fade in and zoom
    tl.to(introContent, {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: "power2.out"
    })
    // Animate the golden line
    .to(logoContainer.querySelector('::after'), {
        width: '60px',
        duration: 0.8,
        ease: "power2.inOut"
    })
    // Fade in brand name and tagline
    .to(brandContainer, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out"
    })
    // Hold for a moment
    .to({}, { duration: 0.5 })
    // Fade everything out
    .to([introContent, intro], {
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut",
        stagger: 0.2,
        onComplete: () => {
            intro.style.display = 'none';
        }
    });
});