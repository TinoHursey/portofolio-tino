const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

function applyTheme(isDark) {
    body.classList.toggle('dark-mode', isDark);
    themeToggleBtn.innerHTML = isDark
        ? '<i class="fa-solid fa-sun"></i><span>Light</span>'
        : '<i class="fa-solid fa-moon"></i><span>Dark</span>';
}

// Muat preferensi tema tersimpan
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'dark') {
    applyTheme(true);
}

themeToggleBtn.addEventListener('click', () => {
    const isDark = !body.classList.contains('dark-mode');
    applyTheme(isDark);
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
});

// Scroll Reveal menggunakan IntersectionObserver
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealElements.forEach((el) => revealObserver.observe(el));

// Highlight link navbar aktif saat scroll & tutup menu mobile otomatis saat diklik
const sections = document.querySelectorAll('header[id], section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const navbarCollapse = document.getElementById('navbarNav');

window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 130;
    sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        }
    });
});

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        if (navbarCollapse.classList.contains('show')) {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
            bsCollapse.hide();
        }
    });
});
