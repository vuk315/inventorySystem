export function loadProducts() {
    const stored = localStorage.getItem("products");
    return stored ? JSON.parse(stored) : [];
  }
  
  export function saveProducts(products) {
    localStorage.setItem("products", JSON.stringify(products));
  }
  
  export function addProduct(products, product) {
    products.push(product);
    saveProducts(products);
  }
  
  export function updateProduct(products, id, newPrice, newStock) {
    const product = products.find(p => p.id === id);
    if (product) {
      product.sale_price = newPrice;
      product.stock = newStock;
      saveProducts(products);
    }
  }
  
  export function deleteProduct(products, id) {
    const updated = products.filter(p => p.id !== id);
    saveProducts(updated);
    return updated;
  }
  
  export async function resetProducts() {
    try {
      const response = await fetch("data/products.json");
      if (!response.ok) throw new Error("Greška pri učitavanju originalnih podataka");
      const original = await response.json();
      saveProducts(original);
      return original;
    } catch (error) {
      console.error("Reset greška:", error);
      return [];
    }
  }
  