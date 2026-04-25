document.addEventListener('DOMContentLoaded', () => {
    // 1. Organic Mobile Navigation implementation
    const navToggle = document.getElementById('nav-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileLinks = document.querySelectorAll('#mobile-nav a');

    if (navToggle && mobileNav) {
        const toggleFlow = () => {
            const isActive = mobileNav.classList.toggle('active');
            document.body.style.overflow = isActive ? 'hidden' : 'auto';
            
            // Visual feedback for dots
            const dots = navToggle.querySelectorAll('.dot');
            if (isActive) {
                dots[0].style.transform = 'translateY(5px) scale(2)';
                dots[1].style.transform = 'translateY(-5px) scale(0.5)';
            } else {
                dots.forEach(d => d.style.transform = 'none');
            }
        };

        navToggle.addEventListener('click', toggleFlow);
        mobileLinks.forEach(link => link.addEventListener('click', toggleFlow));
    }

    // 2. Liquid Parallax Puddle Interaction
    const puddles = document.querySelectorAll('.puddle');
    if (puddles.length > 0) {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5);
            const y = (e.clientY / window.innerHeight - 0.5);
            
            puddles.forEach((p, index) => {
                const depth = (index + 1) * 20;
                p.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
            });
        });
    }

    // 3. Fluid Header Morph on Navigation
    const headerInner = document.querySelector('.header-inner');
    if (headerInner) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 80) {
                headerInner.style.background = 'rgba(255, 255, 255, 0.15)';
                headerInner.style.padding = '10px 30px';
                headerInner.style.borderRadius = '50px';
            } else {
                headerInner.style.background = 'rgba(255, 255, 255, 0.05)';
                headerInner.style.padding = '14px 40px';
                headerInner.style.borderRadius = '120px';
            }
        });
    }

    // 4. Merge Protocol Logic (Form Simulation)
    const liquidForm = document.querySelector('.liquid-form');
    if (liquidForm) {
        liquidForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = liquidForm.querySelector('.fluid-btn');
            const originalLabel = submitBtn.textContent;
            
            submitBtn.textContent = "SYNCHRONIZING CURRENTS...";
            submitBtn.disabled = true;
            submitBtn.style.filter = 'hue-rotate(90deg)';

            setTimeout(() => {
                alert("FLUID_GLASS: Transmission successful. You are now part of the flow.");
                submitBtn.textContent = originalLabel;
                submitBtn.disabled = false;
                submitBtn.style.filter = 'none';
                liquidForm.reset();
            }, 1800);
        });
    }

    // 5. Scroll Reveal with organic timing
    const revealElements = document.querySelectorAll('.glass-liquid');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px) scale(0.95)';
        el.style.transition = `all 1s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s`;
        revealObserver.observe(el);
    });

    console.log("%c[SYSTEM_INIT]: FLUID_GLASS_OS v6.0 LOADING... FLOW_STATE_ACTIVE.", "color: #ff007f; font-family: 'Syne'; font-weight: 800; background: #0d0d0d; padding: 5px;");
});
