document.addEventListener('DOMContentLoaded', () => {
    // 1. Smoked Navigation Overlay System
    const menuBtn = document.getElementById('menu-btn');
    const navOverlay = document.getElementById('nav-overlay');
    const overlayLinks = document.querySelectorAll('#nav-overlay nav a');

    if (menuBtn && navOverlay) {
        const toggleMenu = () => {
            const isActive = navOverlay.classList.toggle('active');
            menuBtn.classList.toggle('active');
            document.body.style.overflow = isActive ? 'hidden' : 'auto';
            
            // Precise Hamburger Transition
            const lines = menuBtn.querySelectorAll('.line');
            if (isActive) {
                lines[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                lines[1].style.transform = 'rotate(-45deg) translate(2px, -1px)';
            } else {
                lines[0].style.transform = 'none';
                lines[1].style.transform = 'none';
            }
        };

        menuBtn.addEventListener('click', toggleMenu);

        overlayLinks.forEach(link => {
            link.addEventListener('click', toggleMenu);
        });
    }

    // 2. Cinematic Entrance Animations (Scroll Reveal)
    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    const revealItems = document.querySelectorAll('.slide-up');
    revealItems.forEach(item => {
        revealObserver.observe(item);
    });

    // 3. Ambient Parallax Effect on Rays
    const lightRay = document.querySelector('.light-ray');
    if (lightRay) {
        window.addEventListener('mousemove', (e) => {
            const moveX = (e.clientX / window.innerWidth - 0.5) * 50;
            const moveY = (e.clientY / window.innerHeight - 0.5) * 50;
            lightRay.style.transform = `translateX(calc(-50% + ${moveX}px)) translateY(${moveY}px)`;
        });
    }

    // 4. Sticky Header State Refinement
    const navBar = document.querySelector('.nav-container');
    if (navBar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navBar.style.background = 'rgba(5, 5, 5, 1)';
                navBar.style.padding = '12px 45px';
            } else {
                navBar.style.background = 'rgba(10, 10, 10, 0.7)';
                navBar.style.padding = '15px 45px';
            }
        });
    }

    // 5. Sophisticated Inquiry Logic (Form Simulation)
    const onyxForm = document.querySelector('.onyx-form');
    if (onyxForm) {
        onyxForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = onyxForm.querySelector('.onyx-btn');
            const origText = btn.textContent;
            
            btn.textContent = "VERIFYING CREDENTIALS...";
            btn.style.letterSpacing = '10px';
            btn.disabled = true;

            setTimeout(() => {
                alert("ONYX_ATELIER: Inquiry accepted. A bespoke consultant will be assigned to your case.");
                btn.textContent = origText;
                btn.style.letterSpacing = '5px';
                btn.disabled = false;
                onyxForm.reset();
            }, 1800);
        });
    }

    console.log("%c[SECURE_INIT]: ONYX_ATELIER_OS v4.0 ACCESS_GRANTED.", "color: #c5a059; font-family: 'Playfair Display'; font-size: 14px; font-weight: bold; background: #050505; padding: 4px;");
});
