document.addEventListener('DOMContentLoaded', () => {
    // Navigation Toggle for Mobile
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Retro active state effect
            if (navMenu.classList.contains('active')) {
                navToggle.style.borderStyle = 'inset';
                navToggle.style.backgroundColor = '#ff69b4';
            } else {
                navToggle.style.borderStyle = 'solid';
                navToggle.style.backgroundColor = '#ffff00';
            }
        });
    }

    // Floating Sparkles Effect
    const snowContainer = document.getElementById('snow-container');
    if (snowContainer) {
        const particles = ['✨', '💖', '⭐', '🌈'];
        for (let i = 0; i < 25; i++) {
            const snowflake = document.createElement('div');
            snowflake.innerHTML = particles[Math.floor(Math.random() * particles.length)];
            snowflake.style.position = 'fixed';
            snowflake.style.top = '-50px';
            snowflake.style.left = Math.random() * 100 + 'vw';
            snowflake.style.fontSize = Math.random() * 15 + 10 + 'px';
            snowflake.style.opacity = Math.random() * 0.7 + 0.3;
            snowflake.style.zIndex = '9999';
            snowflake.style.pointerEvents = 'none';
            snowflake.style.animation = `fall ${Math.random() * 10 + 5}s linear infinite`;
            snowflake.style.animationDelay = `${Math.random() * 5}s`;
            snowContainer.appendChild(snowflake);
        }
    }

    // Helper Animation Style
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fall {
            0% { transform: translateY(-50px) rotate(0deg); opacity: 1; }
            80% { opacity: 0.8; }
            100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    // Form "Submission" Logic
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("THANK YOU FOR YOUR SIGNATURE! HAVE A SPARKLY DAY! 🌈✨");
            form.reset();
        });
    }
});
