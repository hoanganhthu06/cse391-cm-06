function lineTotal(p) {
  return p.price * p.qty;
}

function inventoryValue(list) {
  return list.reduce((sum, p) => sum + lineTotal(p), 0);
}

function stockLevel(qty) {
  if (qty >= 5) return "Du";
  if (qty >= 2) return "Sap het";
  return "Can nhap";
}

console.log(inventoryValue(products)); // PHẢI ra 41380000
console.log(stockLevel(10), stockLevel(3), stockLevel(1));

function findProductBySku(list, sku) {
  return list.find((p) => p.sku === sku);
}

function countByCategory(list, categoryId) {
  return list.filter((p) => p.category_id === categoryId).length;
}

function updateStats() {
  const el = document.querySelector("#stats");
  if (!el) return;
  const total = inventoryValue(products);
  el.textContent =
    `So san pham = ${products.length}\nTong gia tri kho = ${total}`;
}

updateStats();

categories.forEach((cat) => {
  const subset = products.filter((p) => p.category_id === cat.id);
  console.log(cat.name, subset.length, inventoryValue(subset));
});

function attachStockBadges() {
  document.querySelectorAll(".cm-card").forEach((card) => {
    const p = findProductBySku(products, card.dataset.sku);
    if (!p) return;

    const badge = document.createElement("p");
    badge.className = "cm-stock";
    badge.textContent = stockLevel(p.qty);

    card.appendChild(badge);
  });
}

attachStockBadges();