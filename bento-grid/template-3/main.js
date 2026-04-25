document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('nav-links');

    if (burger) {
        burger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Minimalist burger animation
            const spans = burger.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'translateY(3.5px) rotate(45deg)';
                spans[1].style.transform = 'translateY(-3.5px) rotate(-45deg)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.transform = 'none';
            }
        });
    }

    // Scroll reveal animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.card').forEach(card => {
        card.style.opacity = '0';
        card.style.filter = 'blur(10px)';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 1.5s cubic-bezier(0.19, 1, 0.22, 1)';
        observer.observe(card);
    });

    // Helper for active state and fade-in
    const style = document.createElement('style');
    style.innerHTML = `
        .card.fade-in {
            opacity: 1 !important;
            filter: blur(0) !important;
            transform: translateY(0) !important;
        }
        .nav-links.active {
            display: flex !important;
            position: fixed;
            top: 100px;
            left: 0;
            width: 100%;
            height: 100vh;
            background: #f9f8f4;
            flex-direction: column;
            align-items: center;
            padding-top: 5rem;
            z-index: 999;
        }
        .nav-links.active li {
            margin: 1.5rem 0;
        }
        .nav-links.active a {
            font-size: 1.5rem;
        }
    `;
    document.head.appendChild(style);
});
