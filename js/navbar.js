import { loadProducts } from "./dashboard/productsTable.js";
import { loadPartners } from "./dashboard/partners.js";

document.addEventListener('DOMContentLoaded', () => {
  // Hamburger meni toggle
  const hamburger = document.getElementById('hamburgerToggle');
  const navLinks = document.querySelector('.nav-links');

  if (!hamburger || !navLinks) {
    console.warn('Navbar elementi nisu pronađeni.');
    return;
  }

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Zatvori meni nakon klika na dugme
  navLinks.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  // Navigacija između sekcija
  const sectionButtons = [
    { id: 'dashboardBtn', view: 'dashboard' },
    { id: 'productsBtn', view: 'products' },
    { id: 'partnersBtn', view: 'partners' },
    { id: 'salesBtn', view: 'sales' }
  ];

  sectionButtons.forEach(({ id, view }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => showView(view));
    } else {
      console.warn(`Dugme '${id}' nije pronađeno.`);
    }
  });

  // Reset baze
  const resetBtn = document.getElementById('resetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm("Da li ste sigurni da želite da resetujete bazu proizvoda?")) {
        localStorage.removeItem("products");
        location.reload();
      }
    });
  }

  // Logout korisnika
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('loggedInUser');
      window.location.href = 'index.html';
    });
  }
});

// Prikaz sekcija
function showView(viewName) {
  const views = document.querySelectorAll('.view');
  views.forEach(view => view.style.display = 'none');

  const targetView = document.getElementById(`${viewName}View`);
  if (!targetView) {
    console.warn(`Sekcija '${viewName}View' nije pronađena.`);
    return;
  }

  targetView.style.display = 'block';

  // Scroll na dashboard kartice
  if (viewName === 'dashboard') {
    const cardSection = document.getElementById('cardContainer');
    if (cardSection) {
      cardSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Učitavanje proizvoda
  if (viewName === 'products') {
    loadProducts();
  }

  // Učitavanje partnera
  if (viewName === 'partners') {
    loadPartners();
  }

  // Kontrola vidljivosti dugmeta za dodavanje proizvoda
  const addProductBtn = document.getElementById('addProductBtn');
  const addProductForm = document.getElementById('addProductForm');

  if (addProductBtn) {
    addProductBtn.style.display = viewName === 'products' ? 'block' : 'none';
  }

  if (addProductForm) {
    addProductForm.style.display = 'none';
  }
}
