document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Command Navigation Logic
    const navBtn = document.getElementById('nav-btn');
    const mobileNav = document.getElementById('mobile-nav');
    const navLinks = document.querySelectorAll('.nav-overlay a');

    if (navBtn && mobileNav) {
        const toggleNav = () => {
            const isActive = mobileNav.classList.toggle('active');
            navBtn.textContent = isActive ? 'CLOSE_' : 'MENU_';
            navBtn.style.background = isActive ? 'var(--black)' : 'var(--black)';
            navBtn.style.color = isActive ? 'var(--white)' : 'var(--white)';
            document.body.style.overflow = isActive ? 'hidden' : 'auto';
        };

        navBtn.addEventListener('click', toggleNav);
        navLinks.forEach(link => {
            link.addEventListener('click', toggleNav);
        });
    }

    // 2. High-Fidelity Entrance Sequence (Observer)
    const revealElements = document.querySelectorAll('.neo-border, .section-title');
    const revealOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('pastel-reveal-active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px) scale(0.98)';
        el.style.transition = 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1)';
        revealObserver.observe(el);
    });

    // Custom CSS for reveal state
    const revealStyle = document.createElement('style');
    revealStyle.innerHTML = `
        .pastel-reveal-active {
            opacity: 1 !important;
            transform: translateY(0) scale(1) !important;
        }
    `;
    document.head.appendChild(revealStyle);

    // 3. Vertical Parallax Ribbon Interaction
    const verticalText = document.querySelector('.vertical-text');
    if (verticalText) {
        window.addEventListener('scroll', () => {
            const scrollShift = window.scrollY;
            verticalText.style.transform = `rotate(90deg) translateX(${scrollShift * 0.18}px)`;
        });
    }

    // 4. Soft Signal Protocol (Form logic)
    const pastelForm = document.getElementById('pastel-form');
    if (pastelForm) {
        pastelForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = pastelForm.querySelector('.submit-btn');
            const originalLabel = submitBtn.textContent;
            
            submitBtn.textContent = "EMITTING_WAVE...";
            submitBtn.style.background = 'var(--pastel-mint)';
            submitBtn.disabled = true;

            setTimeout(() => {
                alert("PASTEL_MODERN_SIGNAL: Encryption handshake successful. Your wave has reached the lavender shore.");
                submitBtn.textContent = originalLabel;
                submitBtn.style.background = 'white';
                submitBtn.disabled = false;
                pastelForm.reset();
            }, 1800);
        });
    }

    // 5. Header State Transformation on Scroll
    const headerBox = document.querySelector('.header-box');
    if (headerBox) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 80) {
                headerBox.style.padding = '14px 30px';
                headerBox.style.boxShadow = '18px 18px 0 0 var(--black)';
                headerBox.style.background = 'var(--pastel-mint)';
            } else {
                headerBox.style.padding = '18px 35px';
                headerBox.style.boxShadow = 'var(--shadow-offset) var(--shadow-offset) 0 0 var(--black)';
                headerBox.style.background = 'white';
            }
        });
    }

    console.log("%c[SYSTEM_INIT]: PASTEL_MODERN_v6.0 ONLINE. SOFT_BORDERS_ACTIVE.", "color: #e2d1f9; font-family: 'Syne'; font-weight: 800; background: #000; padding: 6px; border: 2px solid #000;");
});
