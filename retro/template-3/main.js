document.addEventListener('DOMContentLoaded', () => {
    // Menu Trigger for Terminal
    const menuTrigger = document.getElementById('menu-trigger');
    const cmdNav = document.getElementById('cmd-nav');

    if (menuTrigger && cmdNav) {
        menuTrigger.addEventListener('click', () => {
            cmdNav.classList.toggle('active');
            menuTrigger.textContent = cmdNav.classList.contains('active') ? '[ STOP_PROC ]' : '[ MENU ]';
        });

        // Close menu when a link is clicked
        const links = cmdNav.querySelectorAll('a');
        links.forEach(l => {
            l.addEventListener('click', () => {
                cmdNav.classList.remove('active');
                menuTrigger.textContent = '[ MENU ]';
            });
        });
    }

    // Advanced Typing Effect for Initial Load
    function typeEffect(element, speed) {
        const text = element.innerHTML;
        element.innerHTML = "";
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                element.append(text.charAt(i));
                i++;
            } else {
                clearInterval(timer);
            }
        }, speed);
    }

    const typeTitle = document.getElementById('type-title');
    if (typeTitle) {
        typeEffect(typeTitle, 40);
    }

    // Simulate "Real-time" Data Log in Footer or Background
    const footer = document.querySelector('.cmd-footer p');
    if (footer) {
        setInterval(() => {
            const bytes = Math.floor(Math.random() * 999);
            const statusCodes = ['200_OK', '404_NF', '500_ERR', '301_MV'];
            const status = statusCodes[Math.floor(Math.random() * statusCodes.length)];
            footer.innerHTML = `SECURE TERMINAL // STATUS: ${status} // BUFFER: ${bytes}KB // (C) 1996`;
        }, 3000);
    }

    // Form "Transmission" Simulation
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('.cmd-btn');
            const originalText = btn.textContent;
            btn.textContent = "[ UPLOADING... ]";
            btn.disabled = true;

            setTimeout(() => {
                alert(">>> PACKET TRANSMITTED SUCCESSFULLY. NO TRACE REMAINING.");
                btn.textContent = originalText;
                btn.disabled = false;
                form.reset();
            }, 1500);
        });
    }

    // Matrix-style console log
    console.log("%c[SYSTEM]: ACCESS_GRANTED. WELCOME_ROOT.", "color: #00ff00; font-family: monospace; font-size: 16px; font-weight: bold; background: #000; padding: 10px;");
});
