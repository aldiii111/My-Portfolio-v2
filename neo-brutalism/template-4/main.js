document.addEventListener('DOMContentLoaded', () => {
    // 1. Bauhaus Navigation System Logic
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const navPill = document.querySelector('.nav-pill');
    const overlayLinks = document.querySelectorAll('.bau-overlay a');

    if (hamburgerBtn && mobileOverlay) {
        const toggleMenu = () => {
            const isActive = mobileOverlay.classList.toggle('active');
            hamburgerBtn.style.background = isActive ? 'var(--bau-red)' : 'var(--bau-yellow)';
            document.body.style.overflow = isActive ? 'hidden' : 'auto';
            
            // Interaction feedback for the dots
            const dots = hamburgerBtn.querySelectorAll('span');
            if (isActive) {
                dots[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                dots[1].style.transform = 'rotate(-45deg) translate(2px, -2px)';
            } else {
                dots.forEach(d => d.style.transform = 'none');
            }
        };

        hamburgerBtn.addEventListener('click', toggleMenu);
        overlayLinks.forEach(link => link.addEventListener('click', toggleMenu));
    }

    // 2. Dynamic Nav States on Scroll
    if (navPill) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navPill.style.background = 'var(--bau-yellow)';
                navPill.style.padding = '12px 40px';
                navPill.style.boxShadow = '15px 15px 0 0 #000';
            } else {
                navPill.style.background = 'var(--white)';
                navPill.style.padding = '16px 45px';
                navPill.style.boxShadow = '10px 10px 0 0 #000';
            }
        });
    }

    // 3. Bauhaus Geometric Motion Logic
    const shapes = document.querySelectorAll('.viz-shapes div');
    const startShapeMotion = () => {
        shapes.forEach((shape, index) => {
            shape.style.transition = 'all 2s cubic-bezier(0.16, 1, 0.3, 1)';
            const move = () => {
                const x = (Math.random() - 0.5) * 30;
                const y = (Math.random() - 0.5) * 30;
                shape.style.transform = `translate(${x}px, ${y}px)`;
                setTimeout(move, 2000 + (index * 500));
            };
            move();
        });
    };
    startShapeMotion();

    // 4. Bauhaus Transmission Protocol (Form Logic)
    const bauForm = document.querySelector('.bau-form');
    if (bauForm) {
        bauForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = bauForm.querySelector('.pill-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = "SYNCING_OBJECTS...";
            submitBtn.style.letterSpacing = '5px';
            submitBtn.disabled = true;

            setTimeout(() => {
                alert("BAUHAUS_PROTOCOL: Geometric relationship confirmed. Data packet merged into primary core.");
                submitBtn.textContent = originalText;
                submitBtn.style.letterSpacing = '1px';
                submitBtn.disabled = false;
                bauForm.reset();
            }, 1800);
        });
    }

    // 5. Scroll Reveal for Geometric Containers
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform += ' scale(1)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    const containers = document.querySelectorAll('.skew-box, .hero-sub, .core-text, .core-viz, .object-card, .talk-panel');
    containers.forEach(container => {
        container.style.opacity = '0';
        container.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
        // Append a base scale for the reveal effect
        container.style.transform += ' scale(0.95)';
        revealObserver.observe(container);
    });

    console.log("%c[BAUHAUS_OS]: v4.0 PRIMARY_CORE INITIALIZED.", "color: #ff3e3e; font-family: 'Unbounded'; font-weight: 900; background: #000; padding: 5px;");
});
