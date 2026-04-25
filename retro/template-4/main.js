document.addEventListener('DOMContentLoaded', () => {
    // Mobile Sidebar Toggle Logic
    const mobileToggle = document.getElementById('mobile-toggle');
    const sidebar = document.getElementById('sidebar');

    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isActive = sidebar.classList.toggle('active');
            mobileToggle.textContent = isActive ? '<<<' : '|||';
            mobileToggle.style.background = isActive ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.1)';
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (sidebar.classList.contains('active') && !sidebar.contains(e.target) && e.target !== mobileToggle) {
                sidebar.classList.remove('active');
                mobileToggle.textContent = '|||';
                mobileToggle.style.background = 'rgba(255,255,255,0.1)';
            }
        });
    }

    // System Tray Clock Implementation
    const clockElement = document.getElementById('system-clock');
    if (clockElement) {
        function updateClock() {
            const now = new Date();
            const hours = now.getHours().toString().padStart(2, '0');
            const minutes = now.getMinutes().toString().padStart(2, '0');
            const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
            clockElement.textContent = `${hours % 12 || 12}:${minutes} ${ampm}`;
        }
        setInterval(updateClock, 1000);
        updateClock();
    }

    // Sidebar Link Navigation behavior
    const sideLinks = document.querySelectorAll('.side-nav a');
    sideLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Close sidebar for mobile view
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
                if(mobileToggle) {
                    mobileToggle.textContent = '|||';
                    mobileToggle.style.background = 'rgba(255,255,255,0.1)';
                }
            }
        });
    });

    // Enterprise-grade Form Submission handling
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector('.submit-vista');
            const originalText = submitBtn.textContent;
            
            // UI Feedback
            submitBtn.textContent = "TRANSMITTING...";
            submitBtn.style.opacity = "0.7";
            submitBtn.disabled = true;

            setTimeout(() => {
                alert("STATION_LOG: Message successfully queued for transmission. TICKET_REF: 0x9F2E [OK]");
                submitBtn.textContent = originalText;
                submitBtn.style.opacity = "1";
                submitBtn.disabled = false;
                form.reset();
            }, 1200);
        });
    }

    // Console Splash
    console.log("%c[CORP-CORE OS] Kernel Version 4.0.1 Loaded.", "color: #0054e3; font-weight: bold; font-family: Tahoma; font-size: 14px;");
});
