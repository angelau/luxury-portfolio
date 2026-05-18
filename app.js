document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 0. INITIALIZE LENIS SMOOTH SCROLL
    // ==========================================================================
    const lenis = new Lenis({
        duration: 1.2,          
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    
    gsap.ticker.lagSmoothing(0);


    // ==========================================================================
    // 1. DESKTOP ONLY: CUSTOM CURSOR & HOVERS
    // ==========================================================================
    const cursor = document.querySelector('.custom-cursor');
    
    if (window.innerWidth > 768 && cursor) {
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;
            cursor.style.left = `${cursorX}px`;
            cursor.style.top = `${cursorY}px`;
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        const interactiveElements = document.querySelectorAll('.nav-item, .brand-logo, .image-wrapper, .theme-toggle-btn, .form-submit-btn');
        
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.style.width = '50px';
                cursor.style.height = '50px';
                cursor.style.backgroundColor = 'transparent';
                cursor.style.border = '1px solid var(--color-text)';
            });
            element.addEventListener('mouseleave', () => {
                cursor.style.width = '8px';
                cursor.style.height = '8px';
                cursor.style.backgroundColor = 'var(--color-text)';
                cursor.style.border = 'none';
            });
        });
    } else {
        if (cursor) cursor.style.display = 'none';
    }


    // ==========================================================================
    // 2. GSAP SCROLL-DRIVEN PARALLAX CORE LOOP
    // ==========================================================================
    gsap.registerPlugin(ScrollTrigger);

    const allProjectImages = document.querySelectorAll(".project-img");

    allProjectImages.forEach((img) => {
        const parentCard = img.closest('.image-wrapper');

        if (parentCard) {
            gsap.fromTo(img, 
                {
                    scale: 1.2,
                    yPercent: -10
                },
                {
                    scale: 1.0,
                    yPercent: 10,
                    ease: "none",
                    scrollTrigger: {
                        trigger: parentCard,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true,
                        markers: false
                    }
                }
            );
        }
    });


    // ==========================================================================
    // 3. NEW: GSAP TIMELINE FOR HERO PAGE ENTRANCE
    // ==========================================================================
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.fromTo('.nav-container', 
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.2 }
    );

    
    if(document.querySelectorAll('.text-line-child').length > 0) {
        tl.fromTo('.text-line-child',
            { yPercent: 100 },
            { yPercent: 0, duration: 1.4, stagger: 0.15 },
            "-=0.8"
        );
    }

    tl.fromTo('.hero-footer-grid',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1 },
        "-=1"
    );


    // ==========================================================================
    // 4. NEW: SCROLLTRIGGER REVEAL PATTERNS FOR GLOBAL ELEMENTS
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    revealElements.forEach((el) => {
        gsap.fromTo(el,
            {
                opacity: 0,
                y: 60
            },
            {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 88%", 
                    toggleActions: "play none none none", 
                    markers: false
                }
            }
        );
    });


    // ==========================================================================
    // 5. LUXURY THEME TOGGLE MECHANICS
    // ==========================================================================
    const themeToggleBtn = document.querySelector('#theme-toggle');
    const bodyElement = document.body;

    if (themeToggleBtn) {
        const savedTheme = localStorage.getItem('portfolio-theme');
        if (savedTheme === 'light') {
            bodyElement.classList.add('light-theme');
        }

        themeToggleBtn.addEventListener('click', () => {
            bodyElement.classList.toggle('light-theme');

            if (bodyElement.classList.contains('light-theme')) {
                localStorage.setItem('portfolio-theme', 'light');
            } else {
                localStorage.setItem('portfolio-theme', 'dark');
            }
            
            ScrollTrigger.refresh();
        });
    }

}); 