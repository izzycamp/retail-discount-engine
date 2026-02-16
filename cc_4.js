const products = [
    { name: "Speaker", category: "electronics", price: 50, inventory: 5 },
    { name: "Sweater", category: "apparel", price: 30, inventory: 11 },
    { name: "Bagels", category: "groceries", price: 6, inventory: 20 },
    { name: "Detergent", category: "household", price: 16, inventory: 15 },
    { name: "Book", category: "education", price: 65, inventory: 8 }
];

for (const product of products) {
    let discountRate = 0;

    swith (product.category) {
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
    product.disountedPrice = product.price - (product.price * discountedRate);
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