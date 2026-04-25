document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('menu-btn');
    const links = document.getElementById('nav-links');

    if (btn) {
        btn.addEventListener('click', () => {
            if (links.style.display === 'flex') {
                links.style.display = 'none';
                btn.innerText = 'MENU';
                btn.style.background = '#fff';
                btn.style.color = '#000';
            } else {
                links.style.display = 'flex';
                btn.innerText = 'CLOSE';
                btn.style.background = '#000';
                btn.style.color = '#fff';
            }
        });
    }

    // Intersection Observer for scroll animations (Snap reveal)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translate(10px, 10px)';
        card.style.transition = 'all 0.4s cubic-bezier(0.17, 0.67, 0.83, 0.67)';
        observer.observe(card);
    });

    const style = document.createElement('style');
    style.innerHTML = `
        .card.active {
            opacity: 1 !important;
            transform: translate(0, 0) !important;
        }
        @media (max-width: 600px) {
            #nav-links.active {
                display: flex !important;
                flex-direction: column;
                position: absolute;
                top: 100px;
                left: 0;
                width: 100%;
                background: #FFEA00;
                border: 4px solid #000;
                padding: 1rem;
                z-index: 1000;
            }
        }
    `;
    document.head.appendChild(style);
});
