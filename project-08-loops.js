/* // LOOPS

// for (let i = 0; i < 3; i++) {
//     console.log(i);
// }

// const customers = [
//     "Ahmed Abubakar",
//     "Aisha Bello",
//     "Yusuf Ibrahim"
// ];

// for (let i = 0; i < customers.length; i++) {
//     console.log(customers[i]);
// }

// const phones = [
//     "Samsung Galaxy A56",
//     "iPhone 15",
//     "Tecno Camon 40",
//     "Google Pixel 9"
// ];

// for (let i = 0; i < phones.length; i++) {
// //     console.log(phones[i]);
// }



const customers = [
    {
        customerName: "Ahmed Abubakar",
        phoneName: "Samsung Galaxy A56",
        phonePrice: 450000,
        quantity: 2
    },
    {
        customerName: "Aisha Bello",
        phoneName: "iPhone 15",
        phonePrice: 1200000,
        quantity: 5
    },
    {
        customerName: "Mary Amaka",
        phoneName: "Infinix Smart 9",
        phonePrice: 180000,
        quantity: 3
    }
];

for (let i = 0; i < customers.length; i++) {
    const totalAmount = customers[i].phonePrice * customers[i].quantity;
    console.log(`
Customer: ${customers[i].customerName}
Phone: ${customers[i].phoneName}
Price: ₦${customers[i].phonePrice.toLocaleString()}
Quantity: ${customers[i].quantity} 
Total Amount: ₦${totalAmount.toLocaleString()}  
----------------------`);

if (customers[i].quantity >= 5) {
    console.log("Delivery: Free");
} else {
    console.log("Delivery: ₦5,000");
}   
console.log("----------------------");
}

// Continue
const scores = [
    45, 80, 32, 90, 67, 25
];

for (let i = 0; i < scores.length; i++) {
    if (scores[i] < 50) {
        continue;
    }
    console.log(`Passed: ${scores[i]}`);
}


// Break
// Example 1
const products = [
    "Samsung",
    "iPhone",
    "Tecno",
    "Infinix",
    "Google Pixel" 
];

for (let i = 0; i < products.length; i++) {
    if (products[i] === "Infinix") {
        console.log("Infinix found!");
        break;
    }
    console.log(`Checking: ${products[i]}`);
}

// Example 2
const numbers = [10, 20, 30, 40, 50];

for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] === 30) {
        break;
    }

    console.log(numbers[i]);
}

*/
const customers = [
    {
        customerName: "Ahmed Abubakar",
        phoneName: "Samsung Galaxy A56",
        phonePrice: 450000,
        quantity: 2
    },
    {
        customerName: "Aisha Bello",
        phoneName: "iPhone 15",
        phonePrice: 1200000,
        quantity: 5
    },
    {
        customerName: "Mary Amaka",
        phoneName: "Infinix Smart 9",
        phonePrice: 180000,
        quantity: 3
    }
];

for (let i = 0; i < customers.length; i++) {

    if (customers[i].customerName === "Aisha Bello") {
        break;
    }

    console.log(`
Customer Found!
Name: ${customers[i].customerName}
Phone: ${customers[i].phoneName}
Price: ₦${customers[i].phonePrice.toLocaleString()}
`);
}