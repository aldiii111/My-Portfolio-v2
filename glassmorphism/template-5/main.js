document.addEventListener('DOMContentLoaded', () => {
    // 1. Sidebar Navigation System
    const sidebar = document.getElementById('sidebar');
    const sidebarOpen = document.getElementById('sidebar-open');
    const sidebarClose = document.getElementById('sidebar-close');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (sidebar) {
        if (sidebarOpen) {
            sidebarOpen.addEventListener('click', () => {
                sidebar.classList.add('active');
            });
        }

        if (sidebarClose) {
            sidebarClose.addEventListener('click', () => {
                sidebar.classList.remove('active');
            });
        }

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                sidebar.classList.remove('active');
                
                // Manual active state update
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });
    }

    // 2. Industrial Dynamic Timestamp
    const timeStampElement = document.querySelector('.time-stamp');
    if (timeStampElement) {
        const updateTime = () => {
            const now = new Date();
            const timeStr = now.toUTCString().split(' ')[4] + '_UTC';
            timeStampElement.textContent = timeStr;
        };
        setInterval(updateTime, 1000);
        updateTime();
    }

    // 3. Workspace Context Tracking (Intersection Observer)
    const sections = document.querySelectorAll('section');
    const pathIndicator = document.querySelector('.current-path');

    const contextObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id').toUpperCase();
                if (pathIndicator) {
                    pathIndicator.textContent = `ROOT / ${sectionId}_VIEW`;
                }
                
                // Sync sidebar highlight
                navLinks.forEach(link => {
                    const linkId = link.getAttribute('href').substring(1).toUpperCase();
                    if (linkId === sectionId) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, { 
        threshold: 0.4,
        rootMargin: '-10% 0px -40% 0px'
    });

    sections.forEach(section => contextObserver.observe(section));

    // 4. Terminal Signal Transmission Logic
    const terminalForm = document.querySelector('.terminal-form');
    if (terminalForm) {
        terminalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = terminalForm.querySelector('.term-btn');
            const originalLabel = submitBtn.textContent;
            
            submitBtn.textContent = ">> EXECUTING_SYSTEM_CALL...";
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.5';

            setTimeout(() => {
                alert("NAVY_CORE: Handshake complete. Data packet synchronized with target node. [STATUS: 200_SUCCESS]");
                submitBtn.textContent = originalLabel;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                terminalForm.reset();
            }, 1800);
        });
    }

    // 5. Ambient Industrial Interactions
    const heroJumbo = document.querySelector('.hero-jumbo');
    if (heroJumbo) {
        heroJumbo.addEventListener('mousemove', (e) => {
            const rect = heroJumbo.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
            heroJumbo.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
        });

        heroJumbo.addEventListener('mouseleave', () => {
            heroJumbo.style.transform = `rotateY(0deg) rotateX(0deg)`;
            heroJumbo.style.transition = 'transform 0.5s ease';
        });

        heroJumbo.addEventListener('mouseenter', () => {
            heroJumbo.style.transition = 'none';
        });
    }

    console.log("%c[SYSTEM_INIT]: NAVY_CORE_OS v5.0.2 READY. KERNEL_LOADED.", "color: #38bdf8; font-family: 'JetBrains Mono'; font-weight: bold; background: #040816; padding: 4px; border: 1px solid #1a233b;");
});
