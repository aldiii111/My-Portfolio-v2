document.addEventListener('DOMContentLoaded', () => {
    // 1. Cyber Sidebar Navigation System
    const sidebar = document.getElementById('cyber-sidebar');
    const mobileToggle = document.getElementById('mobile-sidebar-toggle');
    const navLinks = document.querySelectorAll('.nav-item');

    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = sidebar.classList.toggle('active');
            mobileToggle.textContent = isOpen ? 'X_CLOSE' : 'U_MENU';
            mobileToggle.style.background = isOpen ? 'var(--neon-pink)' : 'var(--neon-green)';
            mobileToggle.style.transform = isOpen ? 'translate(4px, 4px)' : 'none';
        });

        // Close logic on link interaction
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                sidebar.classList.remove('active');
                mobileToggle.textContent = 'U_MENU';
                mobileToggle.style.background = 'var(--neon-green)';
                mobileToggle.style.transform = 'none';
            });
        });
    }

    // 2. Active Section Tracking (Observer)
    const sections = document.querySelectorAll('section');
    const observerOptions = {
        threshold: 0.4,
        rootMargin: '0px'
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    const href = link.getAttribute('href').substring(1);
                    link.classList.toggle('active', href === currentId);
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));

    // 3. Cybernetic Noise/Flicker Effect Simulation
    const flickerElements = document.querySelectorAll('.neon-green-shadow, .neon-pink-shadow, .neon-cyan-shadow');
    
    const triggerFlicker = () => {
        const target = flickerElements[Math.floor(Math.random() * flickerElements.length)];
        target.style.opacity = '0.7';
        setTimeout(() => {
            target.style.opacity = '1';
        }, 40 + Math.random() * 100);
    };

    setInterval(() => {
        if (Math.random() > 0.8) triggerFlicker();
    }, 2000);

    // 4. Terminal Input Execution (Form Logic)
    const cyberForm = document.getElementById('cyber-form');
    if (cyberForm) {
        cyberForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = cyberForm.querySelector('.cyber-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = "SIGNALING_STATION...";
            submitBtn.disabled = true;
            submitBtn.style.background = 'var(--neon-cyan)';

            setTimeout(() => {
                alert("CYBER_BRTL: Data packet received. Encryption successful. Handshake closed.");
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = 'var(--neon-green)';
                cyberForm.reset();
            }, 1500);
        });
    }

    // 5. Cursor Tracking (Parallax Grid Influence)
    const grid = document.querySelector('.pixel-grid');
    if (grid) {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            grid.style.transform = `translate(${x}px, ${y}px)`;
        });
    }

    console.log("%c[ALERT]: CYBER_BRUTAL_INIT(v2.0.46) - ACCESS_GRANTED @ localhost", "color: #d7ff00; background: #000; font-weight: bold; border: 1px solid #fff; padding: 4px;");
});
