document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle Logic
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('#mobile-menu nav a');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
            
            // Toggle body scroll
            document.body.style.overflow = isOpen ? 'hidden' : 'auto';
            
            // Hamburger animation
            const spans = menuToggle.querySelectorAll('span');
            if (isOpen) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close the mobile menu when a link is clicked
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                document.body.style.overflow = 'auto';
                
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // 2. Scroll Reveal Interaction System
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealOnScroll = () => {
        revealElements.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const revealPoint = 100;
            
            if (elementTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load in case elements are already visible

    // 3. Dynamic Navbar Refinement on Scroll
    const navContainer = document.querySelector('#navbar .nav-container');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navContainer.style.background = 'rgba(255, 255, 255, 0.12)';
            navContainer.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.5)';
            navContainer.style.padding = '8px 30px';
        } else {
            navContainer.style.background = 'rgba(255, 255, 255, 0.05)';
            navContainer.style.boxShadow = '0 8px 32px 0 rgba(0, 0, 0, 0.4)';
            navContainer.style.padding = '12px 35px';
        }
    });

    // 4. Smooth Anchor Link Handling (Redundant but ensures consistency)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Contact Form Simulation Feedback
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = "SENDING...";
            submitBtn.style.opacity = "0.7";
            submitBtn.disabled = true;

            // Artificial delay to simulate network request
            setTimeout(() => {
                alert("MESSAGE DELIVERED. Thank you for reaching out!");
                submitBtn.textContent = originalText;
                submitBtn.style.opacity = "1";
                submitBtn.disabled = false;
                contactForm.reset();
            }, 1500);
        });
    }

    // Interactive easter egg: Subtle parallax on hero glass card
    const heroCard = document.querySelector('.hero-card');
    if (heroCard) {
        window.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.pageX) / 40;
            const y = (window.innerHeight / 2 - e.pageY) / 40;
            heroCard.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
        });
    }
});
