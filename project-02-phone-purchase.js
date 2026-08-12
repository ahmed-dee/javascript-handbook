console.log ("==================================");
console.log ("FUNTECH COMMUNICATIONS");
console.log ("==================================");

const customerName = "Ahmed Abubakar";
const phoneName = "Samsung Galaxy A56";
const phonePrice = 450000;
const quantity = 2;
const discount = 50000;
const totalAmount = phonePrice * quantity;
const discountPercentage = discount / totalAmount * 100;
const finalAmount = totalAmount - discount;

console.log(`
Customer: ${customerName}
Phone: ${phoneName}
Price: ₦${phonePrice.toLocaleString()}
Quantity: ${quantity}
------------------------------
Total Amount: ₦${totalAmount.toLocaleString()}
Discount: ₦${discount.toLocaleString()}
Discount Percentage: ${discountPercentage.toLocaleString()}%
Final Amount: ₦${finalAmount.toLocaleString()}
------------------------------
`);

if (quantity >=3) {
    console.log("Free Delivery");
} else {
    console.log("Delivery Fee: ₦5,000");
}

console.log("Thank you for shopping with us.");

