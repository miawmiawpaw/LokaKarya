/**
 * Navbar mengecil dan agak transparan setelah halaman di-scroll.
 * Batas pasang (40) dan lepas (10) dibedakan supaya tidak berkedip.
 */
const header = document.querySelector('.site-header');

function perbaruiNavbar() {
  if (window.scrollY > 40) {
    header.classList.add('is-scrolled');
  } else if (window.scrollY < 10) {
    header.classList.remove('is-scrolled');
  }
}

window.addEventListener('scroll', perbaruiNavbar, { passive: true });
perbaruiNavbar();

/* Menu HP ditutup dengan tombol Esc atau ketukan di luar navbar */
const menuHp = document.getElementById('navmenu');

function tutupMenu() {
  if (menuHp.classList.contains('show') && window.bootstrap) {
    bootstrap.Collapse.getOrCreateInstance(menuHp, { toggle: false }).hide();
    return true;
  }
  return false;
}

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && tutupMenu()) {
    header.querySelector('.navbar-toggler').focus();
  }
});

document.addEventListener('click', function (event) {
  if (!header.contains(event.target)) {
    tutupMenu();
  }
});
