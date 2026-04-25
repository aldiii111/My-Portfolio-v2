document.addEventListener('DOMContentLoaded', () => {
    // Arcade Navigation Toggle (Pause Menu)
    const navBtn = document.getElementById('arcade-nav-toggle');
    const arcadeMenu = document.getElementById('arcade-menu');

    if (navBtn && arcadeMenu) {
        navBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isActive = arcadeMenu.classList.toggle('active');
            navBtn.textContent = isActive ? 'RESUME' : 'PAUSE';
            navBtn.style.color = isActive ? '#000' : '#fff';
            navBtn.style.background = isActive ? '#ffff00' : '#ff00ff';
        });

        // Close menu on ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && arcadeMenu.classList.contains('active')) {
                arcadeMenu.classList.remove('active');
                navBtn.textContent = 'PAUSE';
                navBtn.style.color = '#fff';
                navBtn.style.background = '#ff00ff';
            }
        });

        // Close menu when clicking backdrop
        arcadeMenu.addEventListener('click', (e) => {
            if (e.target === arcadeMenu) {
                arcadeMenu.classList.remove('active');
                navBtn.textContent = 'PAUSE';
                navBtn.style.color = '#fff';
                navBtn.style.background = '#ff00ff';
            }
        });
    }

    // Auto-close menu on link click
    const menuLinks = document.querySelectorAll('#arcade-menu a');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            arcadeMenu.classList.remove('active');
            if (navBtn) {
                navBtn.textContent = 'PAUSE';
                navBtn.style.color = '#fff';
                navBtn.style.background = '#ff00ff';
            }
        });
    });

    // Dynamic Score Counter Simulation
    const p1Score = document.querySelector('.p1-score');
    const hiScoreElement = document.querySelector('.high-score');
    
    if (p1Score) {
        let score = 83921;
        let hiScore = 99999;
        
        setInterval(() => {
            const gain = Math.floor(Math.random() * 15);
            score += gain;
            p1Score.textContent = `P1_SCORE: ${score}`;
            
            if (score > hiScore) {
                hiScore = score;
                hiScoreElement.textContent = `HI-SCORE: ${hiScore}`;
                hiScoreElement.style.color = '#fff';
                hiScoreElement.style.textShadow = '0 0 10px #ffff00';
            }
        }, 1500);
    }

    // Arcade Signal Transmission (Form)
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector('.arcade-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = "MODULATING...";
            submitBtn.disabled = true;

            setTimeout(() => {
                alert(">>> DATA_PACKET_QUEUED. BROADCASTING_ON_AM_750. [OK]");
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                form.reset();
            }, 1200);
        });
    }

    // Game Console Log Splash
    console.log("%c[SYSTEM_INIT]: VIRTUAL_ARCADE_v8.9 READY.", "color: #00ffff; font-weight: bold; background: #120024; padding: 5px; border: 1px solid #ff00ff;");
});
