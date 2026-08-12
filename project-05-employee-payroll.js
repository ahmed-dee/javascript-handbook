/*
========================================
Project 05: Employee Payroll System
Concepts:
- Functions
- Parameters
- Arguments
- Variables
- Arithmetic Operators
- if...else
- Boolean
========================================
*/
/*
function processSalary(
    employeeName,
    department,
    basicSalary,
    bonus,
    tax,
    isPermanent
) {
    const grossSalary = basicSalary + bonus;
    const netSalary = grossSalary - tax;

    console.log(`
==================================
AHMED'DEE PAYROLL SYSTEM
==================================

Employee: ${employeeName}
Department: ${department}
Basic Salary: ₦${basicSalary.toLocaleString()}
Bonus: ₦${bonus.toLocaleString()}
Tax: ₦${tax.toLocaleString()}

------------------------------
Gross Salary: ₦${grossSalary.toLocaleString()}
Net Salary: ₦${netSalary.toLocaleString()}

------------------------------
`)


if (isPermanent) {
    console.log("Employment Status: Permanent");
} else {
    console.log("Employment Status: Contract Staff");
}

console.log("Salary Processed Successfully.");
}

processSalary(
    "Ahmed Abubakar",
    "ICT",
    250000,
    25000,
    15000,
    true
);

processSalary(
    "Aisha Bello",
    "Human Resources",
    180000,
    15000,
    10000,
    false
);

processSalary(
    "John David",
    "Finance",
    350000,
    50000,
    25000,
    true
);

// Return
function greet() {
    return "How are you Ahmed?";
}

console.log(greet());


function calculateDiscount(price, discount) {
    const finalPrice = price - discount;
    return finalPrice;
}

const finalPrice = calculateDiscount(500000, 50000);
console.log(`Final Price is N${finalPrice.toLocaleString()}`);


// calculateNetSalary

function calculateNetSalary(
    basicSalary,
    bonus,
    tax) {
       const grossSalary = basicSalary + bonus;
       const netSalary = grossSalary - tax;
        return netSalary;
    }
const employeeSalary = calculateNetSalary(
    250000,
    25000,
    15000
) ;
console.log(`Employee Net Salary: ₦${employeeSalary.toLocaleString()}`);

if (employeeSalary >= 250000) {
    console.log(`Congratulations! You qualify for the Executive Staff Package.`);
} else {
    console.log(`Standard Staff Package.`);
}
*/

// Bank Account Withdrawal
function withdrawMoney(
    customerName,
    accountBalance,
    withdrawAmount
) {
    const remainingBalance = accountBalance - withdrawAmount;
    return remainingBalance;
}

const balance = withdrawMoney(
    "Ahmed Abubakar",
    850000,
    125000
)

const customerName = "Ahmed Abubakar";

console.log(`
    Customer: ${customerName}
    Account Balance: ₦${balance.toLocaleString()}
    `)

    if (balance >=100000) {
        console.log("Transaction Successful.");
    } else {
        console.log("Warning: Low Account Balance.")
    }


