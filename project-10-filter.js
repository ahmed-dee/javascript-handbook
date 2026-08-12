// FILTER() (filter = select the things that meet a condition.)
const customers = [
    {
        customerName: "Ahmed Abubakar",
        phoneName: "iPhone 15",
        phonePrice: 1200000
    },
    {
        customerName: "Aisha Bello",
        phoneName: "Samsung Galaxy A56",
        phonePrice: 450000
    },
    {
        customerName: "Mary Amaka",
        phoneName: "iPhone 15",
        phonePrice: 1200000
    }
];

const iphoneCustomers = customers.filter(function(customer) {
    return customer.phoneName === "iPhone 15";
});

console.log(iphoneCustomers);

for (const customer of iphoneCustomers) {
    console.log(customer.customerName);
}