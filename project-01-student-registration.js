console.log("========================================");
console.log("STUDENT REGISTRATION SYSTEM");
console.log("========================================");

const registrationNumber = "STU001";
const studentName = "Ahmed Abubakar";
const gender = "Male";
const age = 35;
const state = "Kogi";
let course = "JavaScript";
const score = 68;
const status = true;

console.log(`
Registration Number: ${registrationNumber}
Student Name: ${studentName}
Gender: ${gender}
Age: ${age}
State: ${state}
Course: ${course}
`);
console.log("Registration Successful.");   

if (score >=70) {
    console.log("Grade: A");
} else if (score >=60) {
    console.log("Grade: B");
} else if (score >=50) {
    console.log("Grade: C");
} else {
    console.log("Failed");
}

if (score>=50 && age>=16) {
    console.log("Admission Approved");
} else {
    console.log("Admission Denied");
}

if (score>=50 && age>=16) {
    console.log("Status: Active Student");
} else {
    console.log("Status: Pending Admission");
}




