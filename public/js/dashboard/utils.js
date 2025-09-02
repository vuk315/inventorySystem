// ove je validacija ili provera

export function generateId() {
    return Date.now();
  }
  
  export function validateProduct(product) {
    return product.name && !isNaN(product.sale_price)
    && product.sale_price >= 0 
    && !isNaN(product.stock) &&
    product.stock >= 0;
  }
// Helper za proveru da li partner ima validne podatke

  export function isValidPartner(p) {
    return p &&
      typeof p.id === "number" &&
      typeof p.name === "string" &&
      typeof p.place === "string" &&
      typeof p.cooperation === "number" &&
      typeof p.pib === "number";
  }