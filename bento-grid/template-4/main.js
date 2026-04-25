document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');

    if (toggle) {
        toggle.addEventListener('click', () => {
            links.classList.toggle('active');
        });
    }

    // Scroll reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('pop');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9) translateY(20px)';
        card.style.transition = `all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.1}s`;
        observer.observe(card);
    });

    const style = document.createElement('style');
    style.innerHTML = `
        .card.pop {
            opacity: 1 !important;
            transform: scale(1) translateY(0) !important;
        }
        @media (max-width: 768px) {
            .nav-links.active {
                display: flex !important;
                position: absolute;
                top: 100px;
                left: 5%;
                right: 5%;
                flex-direction: column;
                align-items: center;
                background: white;
                padding: 2rem;
                border-radius: 30px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                z-index: 1000;
            }
        }
    `;
    document.head.appendChild(style);
});
