document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation System Implementation
    const menuTrigger = document.getElementById('menu-trigger');
    const mobileDrawer = document.getElementById('mobile-drawer');

    if (menuTrigger && mobileDrawer) {
        menuTrigger.addEventListener('click', () => {
            mobileDrawer.classList.add('active');
            document.body.style.overflow = 'hidden'; // Stop scrolling
        });

        // Close when clicking links
        const drawerLinks = mobileDrawer.querySelectorAll('a');
        drawerLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileDrawer.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });

        // Close on ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileDrawer.classList.contains('active')) {
                mobileDrawer.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // 2. Dynamic Scroll-based Navbar Styling
    const navInner = document.querySelector('.nav-inner');
    if (navInner) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 80) {
                navInner.style.padding = '10px 30px';
                navInner.style.background = 'rgba(255, 255, 255, 0.08)';
                navInner.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
            } else {
                navInner.style.padding = '12px 35px';
                navInner.style.background = 'rgba(255, 255, 255, 0.03)';
                navInner.style.boxShadow = 'none';
            }
        });
    }

    // 3. Mathematical Precision Entrance Animations
    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.glass-crystal');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        revealObserver.observe(el);
    });

    // 4. Form Action Execution Simulation
    const geoForm = document.querySelector('.geo-form');
    if (geoForm) {
        geoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = geoForm.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            // Interaction Feedback
            submitBtn.textContent = "ID_VERIFYING...";
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.textContent = "SIGNAL_TRANSMITTED_OK";
                setTimeout(() => {
                    alert("GEO_GLASS: Data packet acknowledged by mainframe.");
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    geoForm.reset();
                }, 800);
            }, 1200);
        });
    }

    // 5. Hero Parallax Precision
    const heroBox = document.querySelector('.hero-box');
    if (heroBox && window.innerWidth > 1024) {
        window.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.pageX) / 50;
            const y = (window.innerHeight / 2 - e.pageY) / 50;
            heroBox.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
        });
    }

    console.log("%c[SYSTEM_INIT]: GEO_GLASS_OS v2.4.0 ONLINE", "color: #00d2ff; font-weight: bold; background: #0f1115; border: 1px solid rgba(255,255,255,0.1); padding: 5px;");
});
