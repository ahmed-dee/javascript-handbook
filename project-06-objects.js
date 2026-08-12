// OBJECTS IN JS
const employee = {
    employeeName: "Ahmed Abubakar",
    department: "ICT",
    basicSalary: 250000,
    isPermanent: true
};
console.log(employee.employeeName);
console.log(employee.department);
console.log(employee.basicSalary);
console.log(employee.isPermanent);

employee.department = "Software Development";
console.log(employee.department);

employee.basicSalary = 350000;
console.log(employee.basicSalary);

console.log(employee);

console.log(`Basic Salary: ₦${employee.basicSalary.toLocaleString()}`);

employee.email = "ahmed@example.com";
console.log(employee);

//Receipt
const customer = {
    customerName: "Ahmed Abubakar",
    phoneName: "Samsung Galaxy A56",
    phonePrice: 450000,
    quantity: 2,
    discount: 50000,
    
};

function printReceipt(customer) {
    const totalAmount = customer.phonePrice * customer.quantity;
    const finalAmount = totalAmount - customer.discount;
    
    console.log(`
==============================
FUNTECH COMMUNICATIONS
==============================

Customer: ${customer.customerName}
Phone: ${customer.phoneName}
Price: ₦${customer.phonePrice.toLocaleString()}
Quantity: ${customer.quantity}

------------------------------

Total Amount: ₦${totalAmount.toLocaleString()}
Discount: ₦${customer.discount.toLocaleString()}
Final Amount: ₦${finalAmount.toLocaleString()}

------------------------------
`);
    if (customer.quantity >= 3) {
    console.log(`Delivery: FREE`);
} else {
    console.log(`Delivery: ₦5,000`);
}
}


printReceipt(customer);


