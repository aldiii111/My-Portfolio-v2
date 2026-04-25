document.addEventListener('DOMContentLoaded', () => {
    // Responsive Hamburger Menu Toggle
    const hamburgerBtn = document.getElementById('hamburger-menu');
    const navList = document.getElementById('nav-list');

    if (hamburgerBtn && navList) {
        hamburgerBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isActive = navList.classList.toggle('active');
            hamburgerBtn.textContent = isActive ? 'CLOSE_INDEX' : 'EXPLORE_SITE';
            
            // Retro button state feedback
            hamburgerBtn.style.borderStyle = isActive ? 'inset' : 'outset';
        });

        // Close menu on backdrop click
        document.addEventListener('click', () => {
            navList.classList.remove('active');
            hamburgerBtn.textContent = 'EXPLORE_SITE';
            hamburgerBtn.style.borderStyle = 'outset';
        });

        navList.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    // Search Simulation Logic
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');

    if (searchBtn && searchInput) {
        function runSearch() {
            const query = searchInput.value.trim();
            if (query) {
                searchBtn.textContent = "SEARCHING...";
                searchBtn.disabled = true;
                
                setTimeout(() => {
                    alert(`ALTA-DEV SEARCH RESULTS:\n------------------------\nQuery: "${query}"\nMatches: 1 entry found (CreativeUser Portfolio)\nLocation: /Users/nurrohmanmarduki/Documents/...\n\nClick OK to visit.`);
                    searchBtn.textContent = "ALTA_SEARCH";
                    searchBtn.disabled = false;
                }, 800);
            } else {
                alert("ERROR: Search query null. Please specify keyword.");
            }
        }

        searchBtn.addEventListener('click', runSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') runSearch();
        });
    }

    // Directory Submission Form Logic
    const contactForm = document.getElementById('submit-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('.portal-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = "INDEXING...";
            submitBtn.disabled = true;

            setTimeout(() => {
                alert("CONFIRMATION: Your directory entry has been submitted to our editors. Indexing will complete within 2-3 business days. [CODE: 202_ACCEPTED]");
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                contactForm.reset();
            }, 1500);
        });
    }

    // Auto-update Date Today (Simulating static generation)
    const dateToday = document.querySelector('.date-today');
    if (dateToday) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateToday.textContent = new Date().toLocaleDateString('en-US', options);
    }

    // Portal Status Console Log
    console.log("%c[INFO]: Connecting to ALTA-DEV Mainframe... Connected.", "color: red; font-weight: bold; font-family: 'Times New Roman'; font-size: 14px;");
});
