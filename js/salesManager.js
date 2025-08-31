
export function saveSale(productId, quantity) {
    const today = new Date().toISOString().split("T")[0];
    const sales = JSON.parse(localStorage.getItem("dailySales") || "[]");
  
    sales.push({ date: today, productId, quantity });
    localStorage.setItem("dailySales", JSON.stringify(sales));
  }
  
  export function getSalesByDate(date) {
    const sales = JSON.parse(localStorage.getItem("dailySales") || "[]");
    return sales.filter(s => s.date === date);
  }
// ovo mi ovde radi evidenciju prodaje  

export function updateStock(productId, quantity) {
    const products = JSON.parse(localStorage.getItem("products") || "[]");
    const index = products.findIndex(p => p.barcode === productId);
  
    if (index === -1) {
      console.warn("Proizvod nije pronađen za update:", productId);
      return;
    }
  
    products[index].stock = Math.max(0, products[index].stock - quantity);
    localStorage.setItem("products", JSON.stringify(products));
  }
//   ova apdejtuje stock
  