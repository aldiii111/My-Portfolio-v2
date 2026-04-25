/**
 * ══════════════════════════════════════════════════════
 * OMNIA Dashboard - Main JavaScript
 * ══════════════════════════════════════════════════════
 * 
 * ALUR UTAMA:
 * 1. Inisialisasi AOS (Animate On Scroll)
 * 2. Sidebar toggle (mobile)
 * 3. Page switching (Home, About, Projects, Settings)
 * 4. Card Editor (tambah/hapus card ke Home grid)
 * 5. Project Manager (tambah/hapus project)
 * 6. LocalStorage persistence (data tersimpan saat reload)
 * 
 * ══════════════════════════════════════════════════════
 */

document.addEventListener('DOMContentLoaded', () => {

    // ═══════════════════════════════════════════════════
    // BAGIAN 1: INISIALISASI AOS (Animate On Scroll)
    // ═══════════════════════════════════════════════════
    // AOS adalah library yang menambahkan animasi saat elemen masuk viewport.
    // Kita gunakan atribut data-aos="fade-up" di HTML untuk menentukan tipe animasi.
    // offset: jarak dari bawah viewport sebelum animasi dimulai
    // duration: durasi animasi dalam milidetik
    // once: true berarti animasi hanya terjadi sekali (tidak diulang saat scroll balik)
    AOS.init({
        offset: 80,
        duration: 800,
        once: true,
        easing: 'ease-out-cubic'
    });

    // ═══════════════════════════════════════════════════
    // BAGIAN 2: MOBILE SIDEBAR TOGGLE
    // ═══════════════════════════════════════════════════
    // Di mobile, sidebar tersembunyi di kiri (-translate-x-full).
    // Saat burger di-klik, kita geser sidebar ke posisi normal (translate-x-0)
    // dan tampilkan overlay gelap di belakangnya.

    const mobileBurger = document.getElementById('mobile-burger');
    const mobileSidebar = document.getElementById('mobile-sidebar');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileClose = document.getElementById('mobile-close');

    /**
     * openMobileSidebar()
     * - Tampilkan overlay (latar belakang gelap)
     * - Geser sidebar dari kiri ke posisi terlihat
     * - Kunci scroll body agar halaman tidak bisa di-scroll saat menu terbuka
     */
    function openMobileSidebar() {
        mobileOverlay.classList.remove('hidden');
        mobileSidebar.classList.remove('-translate-x-full');
        document.body.style.overflow = 'hidden';
    }

    /**
     * closeMobileSidebar()
     * - Sembunyikan overlay
     * - Geser sidebar kembali ke kiri (tersembunyi)
     * - Aktifkan kembali scroll body
     */
    function closeMobileSidebar() {
        mobileOverlay.classList.add('hidden');
        mobileSidebar.classList.add('-translate-x-full');
        document.body.style.overflow = '';
    }

    // Event listeners untuk buka/tutup sidebar mobile
    mobileBurger.addEventListener('click', openMobileSidebar);
    mobileClose.addEventListener('click', closeMobileSidebar);
    mobileOverlay.addEventListener('click', closeMobileSidebar); // Klik overlay = tutup

    // ═══════════════════════════════════════════════════
    // BAGIAN 3: PAGE SWITCHING (Navigasi Halaman)
    // ═══════════════════════════════════════════════════
    // Kita menggunakan atribut data-page="home|about|projects|settings"
    // untuk menentukan halaman mana yang aktif.
    // Prinsip: sembunyikan semua section, lalu tampilkan yang dipilih.

    /**
     * switchPage(pageName)
     * @param {string} pageName - Nama halaman: 'home', 'about', 'projects', 'settings'
     * 
     * Langkah-langkah:
     * 1. Sembunyikan semua section.page-section (tambah class 'hidden')
     * 2. Tampilkan section yang data-page-nya cocok (hapus class 'hidden')
     * 3. Update state tombol sidebar (highlight yang aktif)
     * 4. Jika halaman 'home' → render ulang dynamic cards
     * 5. Jika halaman 'projects' → render ulang daftar project
     * 6. Jika halaman 'settings' → render daftar card & project yang tersimpan
     * 7. Refresh AOS agar animasi fade terdeteksi pada elemen baru
     * 8. Refresh Lucide icons pada elemen baru yang di-render
     * 9. Scroll ke atas halaman
     */
    window.switchPage = function(pageName) {
        // Step 1 & 2: Toggle visibility
        document.querySelectorAll('.page-section').forEach(section => {
            section.classList.add('hidden');
        });
        const targetSection = document.querySelector(`[data-page="${pageName}"]`);
        if (targetSection) {
            targetSection.classList.remove('hidden');
        }

        // Step 3: Update sidebar button active state (desktop & mobile)
        document.querySelectorAll('.sidebar-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.nav === pageName);
            // 'active' class = bg-sidebar-hover + text-white (visual highlight)
        });
        document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.nav === pageName);
        });

        // Step 4-6: Render konten dinamis sesuai halaman
        if (pageName === 'home') renderDynamicCards();
        if (pageName === 'projects') renderProjects();
        if (pageName === 'settings') {
            renderSavedCardsList();
            renderSavedProjectsList();
        }

        // Step 7: Refresh AOS agar animasi berjalan pada elemen yang baru muncul
        setTimeout(() => AOS.refresh(), 100);

        // Step 8: Re-create Lucide icons pada elemen baru
        lucide.createIcons();

        // Step 9: Scroll ke atas
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Tutup sidebar mobile jika terbuka
        closeMobileSidebar();
    };

    // Event listeners: klik tombol sidebar → pindah halaman
    document.querySelectorAll('.sidebar-btn, .mobile-nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            switchPage(btn.dataset.nav);
        });
    });

    // ═══════════════════════════════════════════════════
    // BAGIAN 4: CARD EDITOR (Settings → Home)
    // ═══════════════════════════════════════════════════
    // User bisa menambah card kustom via form di Settings.
    // Data card disimpan di localStorage sebagai JSON array.
    // Card ditampilkan di Home page (bento grid) dan di Settings (daftar edit).

    /**
     * getCards()
     * Mengambil array card dari localStorage.
     * localStorage hanya menyimpan string, jadi kita parse JSON.
     * Jika belum ada data, return array kosong [].
     */
    function getCards() {
        return JSON.parse(localStorage.getItem('omnia_cards') || '[]');
    }

    /**
     * saveCards(cards)
     * Menyimpan array card ke localStorage sebagai JSON string.
     * @param {Array} cards - Array objek card [{id, title, desc, type}, ...]
     */
    function saveCards(cards) {
        localStorage.setItem('omnia_cards', JSON.stringify(cards));
    }

    /**
     * renderDynamicCards()
     * Membuat HTML card dari data localStorage dan masukkan ke container di Home page.
     * Setiap card mendapat class Tailwind sesuai tipenya (default/glass/sage).
     */
    function renderDynamicCards() {
        const container = document.getElementById('dynamic-cards-container');
        const cards = getCards();

        // Jika tidak ada card, kosongkan container
        if (cards.length === 0) {
            container.innerHTML = '';
            return;
        }

        // Map setiap card menjadi HTML string
        // Tipe card menentukan background & style:
        //   default → bg-cream border solid
        //   glass   → bg-white/60 backdrop-blur (transparan)
        //   sage    → bg-sage/80 text-white
        container.innerHTML = cards.map(card => {
            const styles = {
                'default': 'bg-cream border border-border-custom',
                'glass': 'bg-white/60 backdrop-blur-xl border border-white/30',
                'sage': 'bg-sage/80 backdrop-blur-xl border border-sage/30 text-white'
            };
            const bgClass = styles[card.type] || styles['default'];

            return `
                <div class="card ${bgClass} rounded-[30px] p-8 shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-card-hover flex flex-col" data-aos="fade-up">
                    <h4 class="font-fraunces font-semibold text-[1.3rem] mb-2">${card.title}</h4>
                    <p class="opacity-70 text-[0.9rem]">${card.desc}</p>
                </div>
            `;
        }).join('');

        // Refresh AOS & Lucide setelah render
        setTimeout(() => AOS.refresh(), 50);
    }

    /**
     * renderSavedCardsList()
     * Menampilkan daftar card yang tersimpan di halaman Settings.
     * Setiap item memiliki tombol hapus (✕).
     */
    function renderSavedCardsList() {
        const list = document.getElementById('saved-cards-list');
        const cards = getCards();

        if (cards.length === 0) {
            list.innerHTML = '<p class="text-sm opacity-50">No custom cards yet.</p>';
            return;
        }

        list.innerHTML = cards.map((card, index) => `
            <div class="flex items-center justify-between bg-white/50 rounded-xl px-4 py-3 border border-border-custom">
                <div>
                    <div class="font-medium text-[0.9rem]">${card.title}</div>
                    <div class="text-[0.75rem] opacity-50">${card.type} card</div>
                </div>
                <button onclick="deleteCard(${index})" class="w-8 h-8 rounded-lg flex items-center justify-center text-red-400 hover:bg-red-50 transition-all">
                    <i data-lucide="x" class="w-4 h-4"></i>
                </button>
            </div>
        `).join('');

        lucide.createIcons();
    }

    // Form submit handler: tambah card baru
    document.getElementById('card-form').addEventListener('submit', (e) => {
        e.preventDefault(); // Cegah reload halaman

        // Ambil data dari form
        const title = document.getElementById('card-title').value.trim();
        const desc = document.getElementById('card-desc').value.trim();
        const type = document.getElementById('card-type').value;

        // Buat objek card baru dengan ID unik (timestamp)
        const cards = getCards();
        cards.push({ id: Date.now(), title, desc, type });
        saveCards(cards);

        // Reset form & refresh daftar
        e.target.reset();
        renderSavedCardsList();
    });

    // Fungsi hapus card (dipanggil dari onclick di HTML)
    window.deleteCard = function(index) {
        const cards = getCards();
        cards.splice(index, 1); // Hapus 1 elemen di posisi index
        saveCards(cards);
        renderSavedCardsList();
    };

    // ═══════════════════════════════════════════════════
    // BAGIAN 5: PROJECT MANAGER
    // ═══════════════════════════════════════════════════
    // Sama seperti Card Editor, tapi untuk project.
    // Project ditampilkan di halaman Projects.

    function getProjects() {
        // Default projects jika localStorage kosong
        const defaults = [
            { id: 1, title: 'Omnia Wellness', category: 'Mindfulness / Health', desc: 'A holistic wellness app designed to bring mindfulness into daily routines.', status: 'completed' },
            { id: 2, title: 'EcoArchive', category: 'Sustainability / Web', desc: 'A digital archive for environmental research and sustainable practices.', status: 'in-progress' }
        ];
        const stored = localStorage.getItem('omnia_projects');
        return stored ? JSON.parse(stored) : defaults;
    }

    function saveProjects(projects) {
        localStorage.setItem('omnia_projects', JSON.stringify(projects));
    }

    /**
     * renderProjects()
     * Membuat card project di halaman Projects.
     * Setiap project menampilkan: nama, kategori, deskripsi, status badge.
     * Status badge memiliki warna berbeda:
     *   completed   → hijau (sage)
     *   in-progress → kuning (accent)
     *   planned     → abu-abu
     */
    function renderProjects() {
        const grid = document.getElementById('projects-grid');
        const projects = getProjects();

        if (projects.length === 0) {
            grid.innerHTML = '<p class="opacity-50 col-span-2">No projects yet. Add one from Settings.</p>';
            return;
        }

        const statusColors = {
            'completed': 'bg-sage/20 text-sage',
            'in-progress': 'bg-accent/20 text-accent',
            'planned': 'bg-gray-200 text-gray-500'
        };

        grid.innerHTML = projects.map((project, index) => `
            <div class="bg-cream border border-border-custom rounded-[30px] p-8 shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-card-hover group" data-aos="fade-up" data-aos-delay="${index * 100}">
                <div class="flex justify-between items-start mb-4">
                    <span class="inline-block px-3 py-1 rounded-full text-[0.7rem] font-bold uppercase ${statusColors[project.status] || statusColors['planned']}">${project.status.replace('-', ' ')}</span>
                    <button onclick="deleteProject(${index})" class="w-7 h-7 rounded-lg flex items-center justify-center text-red-300 hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </div>
                <h4 class="font-fraunces font-semibold text-[1.4rem] mb-1">${project.title}</h4>
                <p class="text-[0.8rem] opacity-50 uppercase mb-3">${project.category}</p>
                <p class="opacity-60 text-[0.9rem] leading-relaxed">${project.desc}</p>
            </div>
        `).join('');

        setTimeout(() => AOS.refresh(), 50);
        lucide.createIcons();
    }

    function renderSavedProjectsList() {
        const list = document.getElementById('saved-projects-list');
        const projects = getProjects();

        if (projects.length === 0) {
            list.innerHTML = '<p class="text-sm opacity-50">No projects yet.</p>';
            return;
        }

        list.innerHTML = projects.map((p, i) => `
            <div class="flex items-center justify-between bg-white/50 rounded-xl px-4 py-3 border border-border-custom">
                <div>
                    <div class="font-medium text-[0.9rem]">${p.title}</div>
                    <div class="text-[0.75rem] opacity-50">${p.category} · ${p.status}</div>
                </div>
                <button onclick="deleteProject(${i})" class="w-8 h-8 rounded-lg flex items-center justify-center text-red-400 hover:bg-red-50 transition-all">
                    <i data-lucide="x" class="w-4 h-4"></i>
                </button>
            </div>
        `).join('');

        lucide.createIcons();
    }

    // Form submit: tambah project
    document.getElementById('project-form').addEventListener('submit', (e) => {
        e.preventDefault();

        const title = document.getElementById('project-title').value.trim();
        const category = document.getElementById('project-category').value.trim();
        const desc = document.getElementById('project-desc').value.trim();
        const status = document.getElementById('project-status').value;

        const projects = getProjects();
        projects.push({ id: Date.now(), title, category, desc, status });
        saveProjects(projects);

        e.target.reset();
        renderSavedProjectsList();
    });

    // Hapus project
    window.deleteProject = function(index) {
        const projects = getProjects();
        projects.splice(index, 1);
        saveProjects(projects);
        renderProjects();
        renderSavedProjectsList();
    };

    // ═══════════════════════════════════════════════════
    // BAGIAN 6: INITIAL RENDER
    // ═══════════════════════════════════════════════════
    // Saat halaman pertama kali di-load, kita render:
    // - Dynamic cards di Home (jika ada di localStorage)
    // - Ini memastikan card yang ditambah sebelumnya tetap muncul

    renderDynamicCards();

    // Log untuk debugging
    console.log('%c[OMNIA] Dashboard loaded successfully.', 'color: #94a684; font-weight: bold;');
});
