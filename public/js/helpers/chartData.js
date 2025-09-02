export function prepareChartData(sales = [], products = []) {
    const labels = [];
    const quantities = [];
    const unknownProducts = new Set();
  
    sales.forEach(sale => {
      if (!sale || typeof sale.productId === "undefined") return;
  
      const product = products.find(p => p.barcode === sale.productId);
      if (!product) {
        if (!unknownProducts.has(sale.productId)) {
          console.warn("Nepoznat proizvod:", sale.productId);
          unknownProducts.add(sale.productId);
        }
        return;
      }
  
      const index = labels.indexOf(product.name);
      if (index === -1) {
        labels.push(product.name);
        quantities.push(sale.quantity);
      } else {
        quantities[index] += sale.quantity;
      }
    });
  
    return { labels, quantities };
  }
  