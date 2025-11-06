// Menu toggle untuk mobile
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});

// Navigasi antar “halaman” (SPA)
const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');

navItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();

    navItems.forEach(nav => nav.classList.remove('active'));
    item.classList.add('active');

    pages.forEach(page => page.classList.add('hidden'));
    pages.forEach(page => page.classList.remove('active'));

    const targetPage = document.getElementById(item.dataset.page);
    targetPage.classList.remove('hidden');
    targetPage.classList.add('active');

    navMenu.classList.remove('show');
  });
});

