// Product array dynamically populating <select>
const products = [
  { id: "p1", name: "Wireless Headphones" },
  { id: "p2", name: "Smartphone" },
  { id: "p3", name: "Laptop" },
  { id: "p4", name: "Smartwatch" },
  { id: "p5", name: "Bluetooth Speaker" },
  { id: "p6", name: "Gaming Mouse" },
  { id: "p7", name: "Mechanical Keyboard" },
  { id: "p8", name: "Tablet" },
  { id: "p9", name: "4K Monitor" },
  { id: "p10", name: "External SSD Drive" }
];

// Populate dropdown
document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("productName");
  products.forEach(product => {
    const option = document.createElement("option");
    option.value = product.id;
    option.textContent = product.name;
    select.appendChild(option);
  });

  // Footer dynamic content
  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("lastModified").textContent =
    "Last Modified: " + document.lastModified;
});
