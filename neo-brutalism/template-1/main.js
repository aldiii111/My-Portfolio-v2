document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation System Implementation
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('#nav-links a');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            const isActive = navLinks.classList.toggle('active');
            // Feedback for the button itself
            mobileToggle.style.background = isActive ? 'var(--color-pink)' : 'var(--color-yellow)';
            mobileToggle.style.transform = isActive ? 'translate(2px, 2px)' : 'none';
            mobileToggle.style.boxShadow = isActive ? '0 0 0 0 var(--black)' : '3px 3px 0 0 var(--black)';
        });

        // Close on link click for better mobile UX
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileToggle.style.background = 'var(--color-yellow)';
                mobileToggle.style.transform = 'none';
                mobileToggle.style.boxShadow = '3px 3px 0 0 var(--black)';
            });
        });

        // Close on ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    }

    // 2. High-Impact Intersection Observer for Entrance Animations
    const revealOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    const elementsToReveal = document.querySelectorAll('.neo-card, .hero-title, .big-label, .hero-subtitle');
    elementsToReveal.forEach(el => {
        // Initial hidden state set via JS to handle No-JS fallback gracefully
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px) scale(0.98)';
        el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        
        // Custom class implementation
        el.classList.add('reveal-prepare');
        revealObserver.observe(el);
    });

    // Dynamic style addition for the reveal class
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        .reveal-active {
            opacity: 1 !important;
            transform: translateY(0) scale(1) !important;
        }
    `;
    document.head.appendChild(styleSheet);

    // 3. Static Marquee Interaction Control
    const marquee = document.querySelector('.marquee');
    if (marquee) {
        marquee.addEventListener('mouseenter', () => {
            marquee.style.animationPlayState = 'paused';
        });
        marquee.addEventListener('mouseleave', () => {
            marquee.style.animationPlayState = 'running';
        });
    }

    // 4. Contact Signal Transmission Execution (Form Logic)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            // Interaction Feedback
            submitBtn.textContent = "SIGNALING_STATION...";
            submitBtn.style.background = 'var(--color-blue)';
            submitBtn.disabled = true;

            // Simulated transmission latency
            setTimeout(() => {
                alert("NETWORK_RESPONSE: [SUCCESS] Message packet received. Awaiting personnel response.");
                submitBtn.textContent = originalText;
                submitBtn.style.background = 'var(--color-yellow)';
                submitBtn.disabled = false;
                contactForm.reset();
            }, 1200);
        });
    }

    // 5. Scroll Progress Indicator Logic (Bonus Feature)
    const scrollBar = document.createElement('div');
    scrollBar.style.position = 'fixed';
    scrollBar.style.top = '0';
    scrollBar.style.left = '0';
    scrollBar.style.height = '6px';
    scrollBar.style.background = 'var(--black)';
    scrollBar.style.width = '0%';
    scrollBar.style.zIndex = '2000';
    document.body.appendChild(scrollBar);

    window.addEventListener('scroll', () => {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        scrollBar.style.width = `${scrolled}%`;
    });

    console.log("%c[SYSTEM]: NEO_BRUTALIST_OS_v1.0 INITIALIZED", "color: #ffde59; background: #000; font-weight: bold; padding: 5px; border-radius: 4px;");
});
