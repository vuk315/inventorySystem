export function renderProducts(products, openEditForm, confirmDelete) {
    const container = document.getElementById("cardContainer");
    container.innerHTML = "";
  
    products.forEach(item => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.setAttribute("data-id", item.id);
  
      card.innerHTML = `
        <h3>${item.name}</h3>
        <p><strong>Na stanju:</strong> ${item.stock || "N/A"} kom</p>
        <p><strong>Cena:</strong> ${item.sale_price} RSD</p>
        <p><strong>Barkod:</strong> ${item.barcode}</p>
        <p><strong>Porez:</strong> ${item.tax}</p>
        <p><strong>Dimenzije:</strong> ${item.dimensions || "N/A"}</p>
        <p><strong>Poreklo:</strong> ${item.origin}</p>
        <button class="btn-edit">Izmeni</button>
        <button class="btn-delete">Obriši</button>
      `;
  
      card.querySelector(".btn-edit").addEventListener("click", () => {
        openEditForm(item.id, item.sale_price, item.stock, item.barcode, item.tax, item.dimensions, item.origin);
      });
  
      card.querySelector(".btn-delete").addEventListener("click", () => {
        confirmDelete(item.id);
      });
  
      container.appendChild(card);
    });
  }
  