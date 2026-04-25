document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-links a');

    // Toggle Mobile Menu
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Hamburger animation toggle (optional, handled by CSS mostly)
        const hamburger = menuToggle.querySelector('.hamburger');
        if (navLinks.classList.contains('active')) {
            hamburger.style.background = 'transparent';
            hamburger.style.setProperty('--before-transform', 'rotate(45deg) translate(5px, 6px)');
            hamburger.style.setProperty('--after-transform', 'rotate(-45deg) translate(5px, -6px)');
        } else {
            hamburger.style.background = 'white';
            hamburger.style.setProperty('--before-transform', 'none');
            hamburger.style.setProperty('--after-transform', 'none');
        }
    });

    // Close menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Simple scroll animation for cards
    const cards = document.querySelectorAll('.bento-card');
    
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

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
        observer.observe(card);
    });
});
