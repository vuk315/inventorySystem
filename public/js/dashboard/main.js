import { generateId, validateProduct } from "./utils.js";
import { renderProducts } from "./ui.js";
import {
  loadProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  resetProducts
} from "./productManager.js";
import { loadPartners, renderPartners, addPartner} from "./partners.js";

let products = loadProducts();
let currentProductId = null;

document.addEventListener("DOMContentLoaded", () => {
  const userData = localStorage.getItem("loggedUser");
  if (!userData) {
    window.location.href = "index.html";
    return;
  }

  const user = JSON.parse(userData);
  document.getElementById("welcomeMessage").innerHTML = `<h2>Dobrodošao nazad, ${user.username} 👋</h2>`;

  window.loadPartners = loadPartners

  if (products.length === 0) {
    resetProducts().then(original => {
      products = original;
      renderProducts(products, openEditForm, confirmDelete);
    });
  } else {
    renderProducts(products, openEditForm, confirmDelete);
  }
});

// Dodavanje proizvoda
document.getElementById("addProductForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const newProduct = {
    id: generateId(),
    name: document.getElementById("productName").value.trim(),
    sale_price: parseFloat(document.getElementById("productPrice").value),
    stock: parseInt(document.getElementById("productStock").value) || 0,
    barcode: document.getElementById("productBarcode").value.trim(),
    tax: parseFloat(document.getElementById("productTax").value),
    dimensions: document.getElementById("productDimensions").value.trim(),
    origin: document.getElementById("productOrigin").value.trim()
  };

  if (!validateProduct(newProduct)) {
    alert("Molimo unesite validne podatke vezane za proizvod");
    return;
  }

  addProduct(products, newProduct);
  products = loadProducts();
  renderProducts(products, openEditForm, confirmDelete);
  e.target.reset();
  e.target.style.display = "none";
});

// Izmena proizvoda
const editModal = document.getElementById("editProductModal");
const closeEditModal = document.getElementById("closeEditModal");
const editForm = document.getElementById("editProductForm");

function openEditForm(productId, currentPrice, currentStock) {
  currentProductId = productId;
  document.getElementById("editPrice").value = currentPrice;
  document.getElementById("editStock").value = currentStock;
  editModal.classList.remove("hidden");
}

closeEditModal.addEventListener("click", () => {
  editModal.classList.add("hidden");
});

editForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const newPrice = parseFloat(document.getElementById("editPrice").value);
  const newStock = parseInt(document.getElementById("editStock").value);
  const newBarcode = parseInt(document.getElementById("editBarcode").value)
  const newTax = parseInt(document.getElementById("editTax").value)
  const newDimensions = document.getElementById("editDimensions").value
  const newOrigin = document.getElementById("editOrigin").value

  updateProduct(products, currentProductId, newPrice, newStock, newBarcode, newTax, newDimensions, newOrigin);
  products = loadProducts();
  renderProducts(products, openEditForm, confirmDelete);
  editModal.classList.add("hidden");
});

// Brisanje proizvoda
function confirmDelete(productId) {
  const confirmed = confirm("Da li želite trajno da obrišete proizvod?");
  if (confirmed) {
    products = deleteProduct(products, productId);
    renderProducts(products, openEditForm, confirmDelete);
  }
}

// Prikaz/skrivene forme
document.getElementById("addProductBtn").addEventListener("click", () => {
  const form = document.getElementById("addProductForm");
  form.style.display = form.style.display === "none" ? "block" : "none";
});
// Zatvaranje forme klikom na X
document.getElementById("closeAddForm").addEventListener("click", () => {
  document.getElementById("addProductForm").style.display = "none";
});


// Dugme za reset
document.getElementById("resetBtn")?.addEventListener("click", async () => {
  products = await resetProducts();
  renderProducts(products, openEditForm, confirmDelete);
});


document.getElementById("partnerForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const newPartner = {
    id: parseInt(document.getElementById("partnerId").value),
    name: document.getElementById("partnerName").value.trim(),
    place: document.getElementById("partnerPlace").value.trim(),
    cooperation: parseFloat(document.getElementById("partnerCooperation").value),
    pib: parseInt(document.getElementById("partnerPib").value)
  };
  if (addPartner(newPartner)) {
    e.target.reset()
    e.target.style.display = 'none'
  }
// vezano
//  za dodavanje
  const partners = JSON.parse(localStorage.getItem("partners") || "[]");
  partners.push(newPartner);
  localStorage.setItem("partners", JSON.stringify(partners));

  renderPartners(partners); //  dinamički dodaje red
  e.target.reset();
  e.target.style.display = "none";
});

document.getElementById("cancelPartnerBtn").addEventListener("click", () => {
  const form = document.getElementById("partnerForm");
  form.style.display = "none";
  form.reset();
});

