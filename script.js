document.addEventListener('DOMContentLoaded', () => {

    /* ========== Fail-Safe Visibility ========== */
    // This ensures that even if ALL scripts fail, the loader hides 
    // and content becomes visible after a few seconds.
    const forceShow = () => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
            loader.classList.add('loader-hidden');
        }
        document.body.classList.add('js-ready');
    };
    
    // Emergency timeout (3 seconds)
    const emergencyTimeout = setTimeout(forceShow, 3000);

    /* ========== GSAP Register & Initialization ========== */
    const init = () => {
        // Clear emergency timeout if we reach here successfully
        clearTimeout(emergencyTimeout);
        forceShow(); // Hide loader

        if (typeof gsap !== 'undefined') {
            try {
                const plugins = [];
                if (typeof ScrollTrigger !== 'undefined') plugins.push(ScrollTrigger);
                if (typeof ScrollToPlugin !== 'undefined') plugins.push(ScrollToPlugin);
                
                if (plugins.length > 0) gsap.registerPlugin(...plugins);
                
                initHeroAnimations();
                initScrollAnimations();
            } catch (e) {
                console.error("GSAP Initialization error:", e);
            }
        }
    };

    // Run initialization after a slight delay to allow rendering
    setTimeout(init, 1500);

    /* ========== Hero Animations (GSAP) ========== */
    function initHeroAnimations() {
        if (typeof gsap === 'undefined') return;

        // Set initial states via GSAP only if it's active
        gsap.set('.reveal-text', { opacity: 0, y: 30, scale: 0.95 });
        
        const tl = gsap.timeline();

        tl.to('.reveal-text', {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.2,
            stagger: 0.1,
            ease: "expo.out"
        })
        .from('.hero-subtitle', {
            opacity: 0,
            y: 20,
            duration: 1,
            ease: "power3.out"
        }, "-=0.8")
        .from('.hero-ctas', {
            opacity: 0,
            y: 20,
            duration: 1,
            ease: "power3.out"
        }, "-=0.8")
        .from('.hero-visual', {
            opacity: 0,
            scale: 0.8,
            duration: 1.5,
            ease: "elastic.out(1, 0.7)"
        }, "-=1.2");
    }

    /* ========== Scroll Reveal Animations ========== */
    function initScrollAnimations() {
        if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

        // Section reveals
        const sections = ['#about', '#grindclub', '#services', '#whyme', '#portfolio', '#reviews', '#faq', '#contact'];
        
        sections.forEach(sec => {
            const el = document.querySelector(sec + ' .container');
            if (!el) return;

            gsap.from(el, {
                scrollTrigger: {
                    trigger: sec,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                opacity: 0,
                y: 40,
                duration: 1,
                ease: "power3.out"
            });
        });

        // Staggered card reveals
        const staggerConfigs = [
            { parent: '.services-grid', items: '.service-card' },
            { parent: '.grind-pillars', items: '.pillar-card' },
            { parent: '.whyme-grid', items: '.whyme-card' }
        ];

        staggerConfigs.forEach(config => {
            if (!document.querySelector(config.parent)) return;

            gsap.from(config.items, {
                scrollTrigger: {
                    trigger: config.parent,
                    start: "top 80%"
                },
                opacity: 0,
                y: 50,
                duration: 1,
                stagger: 0.15,
                ease: "power2.out"
            });
        });
    }

    /* ========== Mouse Parallax (Hero) ========== */
    document.addEventListener('mousemove', (e) => {
        if (typeof gsap === 'undefined' || window.innerWidth < 1024) return;

        const moveX = (e.clientX - window.innerWidth / 2) * 0.005;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.005;

        gsap.to('.hero-visual', {
            x: moveX * 10,
            y: moveY * 10,
            duration: 1.5,
            ease: "power2.out"
        });

        gsap.to('.hero-bg-glow', {
            x: -moveX * 15,
            y: -moveY * 15,
            duration: 2,
            ease: "power2.out"
        });
    });

    /* ========== Scroll Progress & Sticky Navbar ========== */
    const progressBar = document.getElementById('scroll-progress');
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (progressBar) {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + "%";
        }

        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        }
    });

    /* ========== Mobile Menu ========== */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links li a');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    /* ========== FAQ Accordion ========== */
    document.querySelectorAll('.faq-item').forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        if (question && answer) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // Close all
                document.querySelectorAll('.faq-item').forEach(other => {
                    other.classList.remove('active');
                    const otherAnswer = other.querySelector('.faq-answer');
                    if (otherAnswer) otherAnswer.style.maxHeight = null;
                });

                // Open clicked
                if (!isActive) {
                    item.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                    
                    if (typeof gsap !== 'undefined' && typeof ScrollToPlugin !== 'undefined') {
                        gsap.to(window, {
                            duration: 0.6,
                            scrollTo: {
                                y: item,
                                offsetY: 120
                            },
                            ease: "power2.out"
                        });
                    }
                }
            });
        }
    });

});
