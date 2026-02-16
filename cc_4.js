const products = [
    { name: "Speaker", category: "electronics", price: 50, inventory: 5 },
    { name: "Sweater", category: "apparel", price: 30, inventory: 11 },
    { name: "Bagels", category: "groceries", price: 6, inventory: 20 },
    { name: "Detergent", category: "household", price: 16, inventory: 15 },
    { name: "Book", category: "education", price: 65, inventory: 8 }
];

for (const product of products) {
    let discountRate = 0;

    switch (product.category) {
        case "electronics":
            discountRate = 0.20;
            break;

        case "apparel":
            discountRate = 0.15;
            break;

        case "groceries":
        case "household":
            discountRate = 0.10;
            break;

        default:
            discountRate = 0;
    }
    product.discountedPrice = product.price - (product.price * discountRate);
}

let customerType = "student";
let extraDiscount = 0;

if (customerType === "student") {
  extraDiscount = 0.05;
} else if (customerType === "senior") {
  extraDiscount = 0.07;
} else {
  extraDiscount = 0;
}
for (let i = 1; i <= 3; i++) {
  let total = 0;

  console.log(`\n--- Processing Customer ${i} ---`);

  for (const product of products) {
    // Only sell if inventory available
    if (product.inventory > 0) {
      total += product.discountedPrice;
      product.inventory--; // reduce inventory
    }
  }
  total = total - (total * extraDiscount);

  console.log(`Customer ${i} total: $${total.toFixed(2)}`);
}

console.log("\n--- Single Product Details ---");
for (const key in products[0]) {
  console.log(`${key}: ${products[0][key]}`);
}
console.log("\n--- Updated Inventory Report ---");

for (const product of products) {
  console.log("\nProduct Info:");

  for (const [key, value] of Object.entries(product)) {
    console.log(`${key}: ${value}`);
  }
}