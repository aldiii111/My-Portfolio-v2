document.addEventListener('DOMContentLoaded', () => {
    // Start Menu Toggle
    const startButton = document.getElementById('start-button');
    const startMenu = document.getElementById('start-menu');

    if (startButton && startMenu) {
        startButton.addEventListener('click', (e) => {
            e.stopPropagation();
            const isActive = startMenu.classList.toggle('active');
            startButton.classList.toggle('active', isActive);
        });

        document.addEventListener('click', () => {
            startMenu.classList.remove('active');
            startButton.classList.remove('active');
        });

        startMenu.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    // Real-time Clock Tray
    const clockElement = document.getElementById('clock');
    if (clockElement) {
        function updateClock() {
            const now = new Date();
            let hours = now.getHours();
            const minutes = now.getMinutes().toString().padStart(2, '0');
            const ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12;
            hours = hours ? hours : 12; 
            clockElement.textContent = `${hours}:${minutes} ${ampm}`;
        }
        setInterval(updateClock, 1000);
        updateClock();
    }

    // Visitor Counter Simulation
    const counterElement = document.getElementById('v-count');
    if (counterElement) {
        let count = localStorage.getItem('visitorCount') || "000427";
        let newCount = parseInt(count) + 1;
        localStorage.setItem('visitorCount', newCount.toString());
        counterElement.textContent = newCount.toString().padStart(6, '0');
    }

    // Window Management (Close & Z-Index)
    const closeButtons = document.querySelectorAll('.close-btn');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const win = btn.closest('.window');
            if (win) win.style.display = 'none';
        });
    });

    const windows = document.querySelectorAll('.window');
    windows.forEach(win => {
        win.addEventListener('mousedown', () => {
            windows.forEach(w => w.style.zIndex = "10");
            win.style.zIndex = "100";
        });
    });

    // Navigation (Re-open windows and smooth scroll)
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href').substring(1);
            const targetWin = document.getElementById(targetId);
            
            if (targetWin && targetWin.classList.contains('window')) {
                targetWin.style.display = 'flex';
                // Focus behavior
                windows.forEach(w => w.style.zIndex = "10");
                targetWin.style.zIndex = "100";
            }
            
            // Close menu on mobile after click
            if (startMenu && startButton) {
                startMenu.classList.remove('active');
                startButton.classList.remove('active');
            }
        });
    });

    // Desktop Icon Click Handlers
    const desktopIcons = document.querySelectorAll('.desktop-icon');
    desktopIcons.forEach(icon => {
        icon.addEventListener('dblclick', () => {
            const targetId = icon.getAttribute('data-target');
            if (targetId) {
                const targetWin = document.getElementById(targetId);
                if (targetWin) {
                    targetWin.style.display = 'flex';
                    windows.forEach(w => w.style.zIndex = "10");
                    targetWin.style.zIndex = "100";
                }
            }
        });
        
        // Single click for mobile/easier access
        icon.addEventListener('click', () => {
            const targetId = icon.getAttribute('data-target');
            if (targetId && window.innerWidth < 768) {
                const targetWin = document.getElementById(targetId);
                if (targetWin) {
                    targetWin.style.display = 'flex';
                    windows.forEach(w => w.style.zIndex = "10");
                    targetWin.style.zIndex = "100";
                }
            }
        });
    });

    // Console message (Classic webdev Easter egg)
    console.log("%cWELCOME TO THE INFORMATION SUPERHIGHWAY!", "color: blue; font-size: 20px; font-weight: bold; background-color: grey; border: 2px solid white;");
});
