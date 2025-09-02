let products = [];

export async function loadProducts() {
  const stored = localStorage.getItem('products');
  if(stored){
    products = JSON.parse(stored);
    renderTable();
    return;
  }
  try {
    const res = await fetch('products.json');
    products = await res.json();
    renderTable();
  } catch (err) {
    console.error("Greška pri učitavanju proizvoda:", err);
  }
}

export function addProduct(product) {
  products.push(product);
  localStorage.getItem('products', JSON.stringify(products))
  renderTable();
}

function renderTable() {
  const tbody = document.querySelector('#productsTable tbody');
  tbody.innerHTML = '';

  products.forEach(prod => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${prod.name || "-"}</td>
      <td>${prod.sale_price?.toFixed(2) || "0.00"} rsd </td>
      <td>${prod.stock ?? 0}</td>
      <td>${prod.barcode || "-"}</td>
      <td>${prod.tax ?? "0"}%</td>
      <td>${prod.dimensions || "-"}</td>
      <td>${prod.origin || "-"}</td>
      
    `;
    tbody.appendChild(row);
  });
}
