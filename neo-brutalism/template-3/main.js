document.addEventListener('DOMContentLoaded', () => {
    // 1. Editorial Overlay Navigation Controller
    const menuTrigger = document.getElementById('menu-trigger');
    const closeMenu = document.getElementById('close-menu');
    const navOverlay = document.getElementById('nav-overlay');
    const overlayLinks = document.querySelectorAll('#nav-overlay a');

    if (menuTrigger && navOverlay) {
        const openNav = () => {
            navOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        };

        const closeNav = () => {
            navOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        };

        menuTrigger.addEventListener('click', openNav);
        if (closeMenu) closeMenu.addEventListener('click', closeNav);

        overlayLinks.forEach(link => {
            link.addEventListener('click', closeNav);
        });
    }

    // 2. High-Impact Editorial Scroll Reveal
    const revealElements = document.querySelectorAll('.neo-border, .section-label');
    const revealOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('editorial-reveal-active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
        revealObserver.observe(el);
    });

    // Custom class logic injected for reveal state
    const styleTag = document.createElement('style');
    styleTag.innerHTML = `
        .editorial-reveal-active {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(styleTag);

    // 3. Classifieds Inquiry System Interaction
    const editorialForm = document.querySelector('.editorial-form');
    if (editorialForm) {
        editorialForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = editorialForm.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            // Interaction visual feedback
            submitBtn.textContent = "PRINTING_AD_FOR_PRESS...";
            submitBtn.style.background = 'var(--crimson)';
            submitBtn.disabled = true;

            setTimeout(() => {
                alert("THE_PORTFOLIO_NOTICE: Your inquiry has been logged in the classifieds records for Issue 03.");
                submitBtn.textContent = originalText;
                submitBtn.style.background = 'var(--black)';
                submitBtn.disabled = false;
                editorialForm.reset();
            }, 1800);
        });
    }

    // 4. Subtle Page Scroll Parallax Logic (Hero Stat Sidebar)
    const statBox = document.querySelector('.hero-sidebar');
    if (statBox && window.innerWidth > 1024) {
        window.addEventListener('scroll', () => {
            const scrollVal = window.scrollY;
            statBox.style.transform = `translateY(${scrollVal * 0.12}px)`;
        });
    }

    console.log("%c[MASTHEAD]: THE_PORTFOLIO_ISSUE_03 EDITION ONLINE", "color: #a52424; font-family: 'DM Serif Display'; font-size: 14px; font-weight: bold; background: #fff; padding: 5px; border: 2px solid #000;");
});
