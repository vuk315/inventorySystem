import { getSalesByDate, saveSale, updateStock } from "./salesManager.js";
import { loadProducts } from "./dashboard/productManager.js";
import { prepareChartData } from "./helpers/chartData.js";

document.addEventListener("DOMContentLoaded", () => {
  const today = new Date().toISOString().split("T")[0];
  let products = loadProducts();

  const ctx = document.getElementById("dailySalesChart").getContext("2d");
  const initialSales = getSalesByDate(today);
  const { labels, quantities } = prepareChartData(initialSales, products);

  const chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: "Dnevna prodaja",
        data: quantities,
        backgroundColor: "#2ecc71"
      }]
    },
    options: {
      plugins: {
        title: {
          display: true,
          text: "Prodaja za danas"
        }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });

  const select = document.getElementById("productSelect");
  function populateSelect() {
    select.innerHTML = "";
    products.forEach(p => {
      const option = document.createElement("option");
      option.value = p.barcode;
      option.textContent = `${p.name} (${p.stock} kom)`;
      select.appendChild(option);
    });
  }
  populateSelect();

  document.getElementById("saleForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const productId = select.value;
    const quantity = parseInt(document.getElementById("saleQuantity").value);

    const selectedProduct = products.find(p => p.barcode === productId);
    if (!selectedProduct) {
      alert("Greška: proizvod nije pronađen.");
      return;
    }

    if (quantity > selectedProduct.stock) {
      alert(`Nema dovoljno zaliha! Trenutno stanje: ${selectedProduct.stock} kom.`);
      return;
    }

    saveSale(productId, quantity);
    updateStock(productId, quantity);
    alert("Prodaja evidentirana!");
    e.target.reset();

    products = loadProducts(); // osveži stanje
    populateSelect(); // osveži prikaz u select-u

    const updatedSales = getSalesByDate(today);
    const { labels, quantities } = prepareChartData(updatedSales, products);

    chart.data.labels = labels;
    chart.data.datasets[0].data = quantities;
    chart.update();
  });
});
