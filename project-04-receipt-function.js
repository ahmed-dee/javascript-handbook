function printReceipt(
    customerName,
    phoneName,
    phonePrice,
    quantity,
    discount
) {
    const totalAmount = phonePrice * quantity;
    const discountPercentage = discount / totalAmount * 100;
    const finalAmount = totalAmount - discount;

    console.log(`
==================================
FUNTECH COMMUNICATIONS
==================================

Customer: ${customerName}
Phone: ${phoneName}
Price: ₦${phonePrice.toLocaleString()}
Quantity: ${quantity}

------------------------------

Total Amount: ₦${totalAmount.toLocaleString()}
Discount: ₦${discount.toLocaleString()}
Discount Percentage: ${discountPercentage.toFixed(2)}%
Final Amount: ₦${finalAmount.toLocaleString()}

------------------------------
`);

    if (quantity >= 3) {
        console.log("Free Delivery");
    } else {
        console.log("Delivery Fee: ₦5,000");
    }

    console.log("Thank you for shopping with us.");
}

printReceipt(
    "Ahmed Abubakar",
    "Samsung Galaxy A56",
    450000,
    2,
    50000
);

printReceipt(
    "Aisha Bello",
    "iPhone 15",
    1200000,
    3,
    100000
);