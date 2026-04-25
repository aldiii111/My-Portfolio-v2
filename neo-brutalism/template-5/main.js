document.addEventListener('DOMContentLoaded', () => {
    // 1. Industrial Command Sidebar logic
    const navTrigger = document.getElementById('nav-trigger');
    const closeSide = document.getElementById('close-side');
    const sideMenu = document.getElementById('side-menu');
    const navLinks = document.querySelectorAll('.industrial-sidebar nav a');

    if (navTrigger && sideMenu) {
        const openCmd = () => {
            sideMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        };

        const closeCmd = () => {
            sideMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        };

        navTrigger.addEventListener('click', openCmd);
        if (closeSide) closeSide.addEventListener('click', closeCmd);

        navLinks.forEach(link => {
            link.addEventListener('click', closeCmd);
        });
    }

    // 2. Real-time System Clock Synchronization
    const clockElement = document.getElementById('live-clock');
    const startClockSync = () => {
        const update = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour12: false, 
                hour: '2-digit', 
                minute: '2-digit', 
                second: '2-digit' 
            });
            clockElement.textContent = `SYS_TIME: [${timeString}]`;
        };
        update();
        setInterval(update, 1000);
    };
    if (clockElement) startClockSync();

    // 3. Panel Entrance Sequence (Intersection Observer)
    const panels = document.querySelectorAll('.industrial-panel');
    const panelObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('panel-active');
                panelObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    panels.forEach(panel => {
        panel.style.opacity = '0';
        panel.style.transform = 'translateY(80px)';
        panel.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
        panelObserver.observe(panel);
    });

    // Style injection for panel reveal
    const revealStyle = document.createElement('style');
    revealStyle.innerHTML = `
        .panel-active {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(revealStyle);

    // 4. Status Bar Progress Animation
    const fillBars = document.querySelectorAll('.status-bar .fill');
    const startStatusAnimation = () => {
        fillBars.forEach(bar => {
            const target = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.transition = 'width 2s cubic-bezier(0.16, 1, 0.3, 1)';
                bar.style.width = target;
            }, 800);
        });
    };
    startStatusAnimation();

    // 5. Bit-Sync Protocol (Form Submission logic)
    const industrialForm = document.querySelector('.industrial-form');
    if (industrialForm) {
        industrialForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = industrialForm.querySelector('.industrial-btn');
            const originalLabel = submitBtn.textContent;
            
            submitBtn.textContent = "INITIALIZING_BIT_SYNC...";
            submitBtn.style.background = '#4b5563';
            submitBtn.disabled = true;

            setTimeout(() => {
                alert("SYS_SIGNAL: Handshake successful. Bitstream transmission complete. Connection closed.");
                submitBtn.textContent = originalLabel;
                submitBtn.style.background = 'var(--black)';
                submitBtn.disabled = false;
                industrialForm.reset();
            }, 1800);
        });
    }

    // Console System Log
    console.log("%c[SYSTEM_INIT]: BLUEPRINT_OS_v5.0 READY. ALL CORE MODULES ONLINE.", "color: #10b981; font-family: 'JetBrains Mono'; font-weight: 800; background: #111827; padding: 6px; border: 2px solid #000;");
});
