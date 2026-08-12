// Break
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

// for (let i = 0; i < customers.length; i++) {
//     if (customers[i].customerName === "Mary Amaka") {
//         console.log(`Customer found: ${customers[i].customerName}`);
//         console.log(`Phone: ${customers[i].phoneName}`);
//         console.log(`Price: ₦${customers[i].phonePrice.toLocaleString()}`);
//         break;
//     }
// }

// for (let i = 0; i < customers.length; i++) {
//     if (customers[i].customerName === "Aisha Bello") {
//         console.log(`Customer found: ${customers[i].customerName}`);
//         console.log(`Phone: ${customers[i].phoneName}`);
//         console.log(`Price: ₦${customers[i].phonePrice.toLocaleString()}`);
//         console.log(`Quantity: ${customers[i].quantity}`);
//         break;
//     }
// }

// Return
// function findCustomer(customerName) {
//     for (let i = 0; i < customers.length; i++) {
//         if (customers[i].customerName === customerName) {
//             return customers[i];
//         }
//     }
// }

// const customerFound = findCustomer("Mary Amaka");
// if (customerFound) {
//     console.log(`Customer: ${customerFound.customerName}`);
//     console.log(`Phone: ${customerFound.phoneName}`);
//     console.log(`Price: ₦${customerFound.phonePrice.toLocaleString()}`);
//     console.log(`Quantity: ${customerFound.quantity}`);
// } else {
//     console.log("Customer not found.");
// }

function findCustomer(searchTerm) {
    for (let i = 0; i < customers.length; i++) {
        if (customers[i].phoneName === searchTerm) {
            return customers[i];
        }
    }
}

const customerFound = findCustomer("iPhone 15");
if (customerFound) {
    console.log(`Customer: ${customerFound.customerName}`);
    console.log(`Phone: ${customerFound.phoneName}`);
    console.log(`Price: ₦${customerFound.phonePrice.toLocaleString()}`);
    console.log(`Quantity: ${customerFound.quantity}`);
} else {
    console.log("Customer not found.");
}

