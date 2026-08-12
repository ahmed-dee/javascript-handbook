// FUNTECH Customer & Sales Manager

const customers = [
    {
        customerName: "Daniel Okoro",
        phoneName: "Google Pixel 9",
        phonePrice: 950000,
        quantity: 1
    },
    {
        customerName: "Fatima Yusuf",
        phoneName: "Tecno Camon 40",
        phonePrice: 420000,
        quantity: 2
    },
    {
        customerName: "Chinedu Eze",
        phoneName: "OnePlus 13R",
        phonePrice: 780000,
        quantity: 1
    },
    {
        customerName: "Grace Mensah",
        phoneName: "Redmi Note 14",
        phonePrice: 350000,
        quantity: 3
    }
];

let totalSales = 0;
let totalPhones = 0;
let highestPurchase = 0;
let topCustomer = "";

for (let i = 0; i < customers.length; i++) {
  const  totalAmount = customers[i].phonePrice * customers[i].quantity;
  if (totalAmount > highestPurchase) {
    highestPurchase = totalAmount;
    topCustomer = customers[i].customerName;
}
  
    console.log(`Customer: ${customers[i].customerName}`);
    console.log(`Phone: ${customers[i].phoneName}`);
    console.log(`Price: ₦${customers[i].phonePrice.toLocaleString()}`);
    console.log(`Quantity: ${customers[i].quantity}`);
    console.log(`Total Amount: ₦${totalAmount.toLocaleString()}`);

    totalSales = totalSales + totalAmount;
    totalPhones = totalPhones + (customers[i].quantity);
    if (customers[i].quantity >= 2) {
        console.log(`Multiple Phones: ${customers[i].customerName}`);
    }

    if (customers[i].quantity >= 3) {console.log(`FREE Delivery`);

  } else {
    console.log(`Delivery: ₦5,000`);
  }
    console.log(`--------------------------------`);
}

console.log(`Total Sales: ₦${totalSales.toLocaleString()}`);
console.log(`Total Phones Sold: ${totalPhones}`);

console.log(`Top Customer: ${topCustomer}`);
console.log(`Highest Purchase: ₦${highestPurchase.toLocaleString()}`);
