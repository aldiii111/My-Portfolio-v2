document.addEventListener('DOMContentLoaded', () => {
    // 1. Entrance Animations using Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply basic reveal style
    const reveals = document.querySelectorAll('.neo-box, .project-card, h1, h2');
    reveals.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
        observer.observe(el);
    });

    // 2. Button "Impact" effect
    const buttons = document.querySelectorAll('.neo-button');
    buttons.forEach(btn => {
        btn.addEventListener('mousedown', () => {
            btn.style.transform = 'translate(6px, 6px)';
            btn.style.boxShadow = '0px 0px 0px 0px #000';
        });

        btn.addEventListener('mouseup', () => {
            btn.style.transform = '';
            btn.style.boxShadow = '';
        });
    });

    // 3. Hero Image Parallax (Subtle)
    const heroImage = document.getElementById('hero-image');
    if (heroImage) {
        window.addEventListener('mousemove', (e) => {
            const moveX = (e.clientX - window.innerWidth / 2) / 50;
            const moveY = (e.clientY - window.innerHeight / 2) / 50;
            heroImage.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    }

    // 4. Console Log Signature
    console.log('%c DIGITAL CRAFTSMAN v1.0 ', 'background: #fde047; color: #000; font-weight: bold; border: 2px solid #000; padding: 4px;');
});
