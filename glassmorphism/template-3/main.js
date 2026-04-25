document.addEventListener('DOMContentLoaded', () => {
    // 1. Arctic Side Drawer Logic
    const mobileToggle = document.getElementById('mobile-toggle');
    const sideDrawer = document.getElementById('side-drawer');
    const drawerLinks = document.querySelectorAll('#side-drawer nav a');

    if (mobileToggle && sideDrawer) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = sideDrawer.classList.toggle('active');
            mobileToggle.textContent = isOpen ? '✕' : '≡';
            document.body.style.overflow = isOpen ? 'hidden' : 'auto';
            
            // Visual transition for button
            mobileToggle.style.transform = isOpen ? 'rotate(90deg)' : 'rotate(0deg)';
            mobileToggle.style.transition = 'all 0.4s ease';
        });

        // Close on link interaction
        drawerLinks.forEach(link => {
            link.addEventListener('click', () => {
                sideDrawer.classList.remove('active');
                mobileToggle.textContent = '≡';
                mobileToggle.style.transform = 'rotate(0deg)';
                document.body.style.overflow = 'auto';
            });
        });
    }

    // 2. Serene Scroll Reveal System
    const revealElements = document.querySelectorAll('.scroll-fade');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // We keep observing for potential re-animation if desired, but here we leave as is for minimalism
            }
        });
    }, { 
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px' 
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 3. Global Navigation State Response
    const navBar = document.querySelector('.nav-content');
    if (navBar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 60) {
                navBar.style.background = 'rgba(255, 255, 255, 0.85)';
                navBar.style.padding = '10px 40px';
                navBar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
            } else {
                navBar.style.background = 'rgba(255, 255, 255, 0.42)';
                navBar.style.padding = '14px 45px';
                navBar.style.boxShadow = 'none';
            }
        });
    }

    // 4. Subtle Parallax for the Arctic Landscape
    const aurora = document.querySelector('.aurora');
    if (aurora) {
        window.addEventListener('mousemove', (e) => {
            const screenX = (e.clientX / window.innerWidth - 0.5) * 30;
            const screenY = (e.clientY / window.innerHeight - 0.5) * 30;
            aurora.style.transform = `translate(${screenX}px, ${screenY}px)`;
        });
    }

    // 5. Minimal Form Interaction Logic
    const arcticForm = document.querySelector('.minimal-form');
    if (arcticForm) {
        arcticForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = arcticForm.querySelector('.arctic-btn');
            const originalText = btn.textContent;
            
            btn.textContent = "TRANSMITTING...";
            btn.style.opacity = '0.7';
            btn.disabled = true;

            setTimeout(() => {
                alert("ARCTIC_COMMS: Signal received. Solitude remains, but your message is logged.");
                btn.textContent = originalText;
                btn.style.opacity = '1';
                btn.disabled = false;
                arcticForm.reset();
            }, 1500);
        });
    }

    console.log("%c[INFO]: ARCTIC_OS v1.1 INITIALIZED. TEMPERATURE NOMINAL.", "color: #7f8c8d; font-style: italic; font-weight: bold; background: #fff; padding: 4px;");
});
