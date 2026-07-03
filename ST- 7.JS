// TASK-1

let students = [
{
    name: "Naveen",
    id: 101,
    mark: 85
},
{
    name: "John",
    id: 102,
    mark: 45
},
{
    name: "Arun",
    id: 103,
    mark: 25
}
];

for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}

for (let i = 0; i < students.length; i++) {
    console.log(students[i].name);
}
for (let i = 0; i < students.length; i++) {
    if (students[i].id === 102) {
        console.log(students[i]);
    }
}
for (let i = 0; i < students.length; i++) {
    if (students[i].mark >= 35) {
        console.log(students[i]);
    }
}
console.log("Total Students:", students.length);



// TASK-2
let employees = [
{
    name: "Naveen",
    salary: 30000
},
{
    name: "John",
    salary: 45000
},
{
    name: "Arun",
    salary: 60000
}
];

let highest = employees[0].salary;

for (let emp of employees) {
    if (emp.salary > highest) {
        highest = emp.salary;
    }
}

console.log("Highest Salary:", highest);

let lowest = employees[0].salary;

for (let emp of employees) {
    if (emp.salary < lowest) {
        lowest = emp.salary;
    }
}

console.log("Lowest Salary:", lowest);

for (let emp of employees) {
    emp.salary += 5000;
}

console.log(employees);

let total = 0;

for (let emp of employees) {
    total += emp.salary;
}

console.log("Total Salary:", total);

for (let emp of employees) {
    if (emp.salary > 40000) {
        console.log(emp);
    }
}

// TASK-3

let products = [
{
    name: "Laptop",
    price: 50000
},
{
    name: "Mouse",
    price: 500
},
{
    name: "Keyboard",
    price: 1500
}
];
for (let product of products) {
    console.log(product.name);
}
let bill = 0;

for (let product of products) {
    bill += product.price;
}

console.log("Total Bill:", bill);
for (let product of products) {
    if (product.name === "Mouse") {
        console.log(product);
    }
}
for (let product of products) {
    product.price = product.price - (product.price * 0.10);
}

console.log(products);
let finalBill = 0;

for (let product of products) {
    finalBill += product.price;
}

console.log("Final Bill:", finalBill);

// TASK-4

let account = {
    name: "Naveen",
    balance: 50000
};
account.balance += 10000;
account.balance -= 5000;
console.log(account.balance);
if (account.balance < 20000) {
    console.log("Low Balance");
}
else {
    console.log("Balance is sufficient");
}
console.log(account);

// TASKI-5

let username = ("Enter Username");
let password = ("Enter Password");

if (username === "admin" && password === "1234") {
    alert("Welcome");
}
else {
    alert("Invalid Username or Password");
}


// TASK-6


let signal = ("Enter Signal");

switch (signal.toLowerCase()) {
    case "red":
        console.log("Stop");
        break;

    case "yellow":
        console.log("Ready");
        break;

    case "green":
        console.log("Go");
        break;

    default:
        console.log("Invalid Signal");


}



// TASK-7

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let balance = 50000;

console.log("====== ATM MACHINE ======");
console.log("1. Balance");
console.log("2. Deposit");
console.log("3. Withdraw");
console.log("4. Exit");

rl.question("Enter your choice: ", function (choice) {
    choice = Number(choice);

    switch (choice) {
        case 1:
            console.log("Current Balance: ₹" + balance);
            rl.close();
            break;

        case 2:
            rl.question("Enter deposit amount: ₹", function (amount) {
                balance += Number(amount);
                console.log("Updated Balance: ₹" + balance);
                rl.close();
            });
            break;

        case 3:
            rl.question("Enter withdrawal amount: ₹", function (amount) {
                amount = Number(amount);

                if (amount > balance) {
                    console.log("Insufficient Balance");
                } else {
                    balance -= amount;
                    console.log("Updated Balance: ₹" + balance);
                }

                rl.close();
            });
            break;

        case 4:
            console.log("Thank You");
            rl.close();
            break;

        default:
            console.log("Invalid Choice");
            rl.close();
    }
});

// TASK-8

let score = [10, 25, 40, 60, 80, 100];

let higher = Math.max(...score);
let lower = Math.min(...score);

let total = 0;

for (let s of score) {
    total += s;
}

let average = total / score.length;

console.log("Highest:", higher);
console.log("Lowest:", lower);
console.log("Total:", total);
console.log("Average:", average);


// TASK-9


let age = Number(prompt("Enter Age"));

if (age >= 18) {
    let booking = confirm("Book Ticket?");

    if (booking) {
        alert("Ticket Booked");
    }
}
else {
    s("Not Allowed");
}


// TASK-10

let token = Number(("Enter Token"));

switch (token) {
    case 1:
        console.log("Doctor A");
        break;

    case 2:
        console.log("Doctor B");
        break;

    case 3:
        console.log("Doctor C");
        break;

    default:
        console.log("Invalid Token");
}


// TASK-11


let fruits = ["Apple", "Orange", "Banana"];

console.log(fruits);

fruits.push("Mango");
console.log(fruits);

fruits.pop();
console.log(fruits);

fruits.shift();
console.log(fruits);

fruits.unshift("Grapes");
console.log(fruits);

fruits.splice(1, 0, "Kiwi");
console.log(fruits);

let newFruits = fruits.slice(0, 2);
console.log(newFruits);


// TASK-12

let employees = [
    { name: "A", salary: 20000 },
    { name: "B", salary: 35000 },
    { name: "C", salary: 50000 },
    { name: "D", salary: 70000 }
];
let bonus = employees.map(emp => ({
    ...emp,
    salary: emp.salary + 5000
}));

console.log(bonus);
let highSalary = employees.filter(emp => emp.salary > 30000);

console.log(highSalary);
let employee = employees.find(emp => emp.salary === 50000);

console.log(employee);
let total = employees.reduce((sum, emp) => {
    return sum + emp.salary;
}, 0);

console.log(total);

console.log(
    employees.some(emp => emp.salary > 60000)
);

console.log(
    employees.every(emp => emp.salary > 15000)
);


// TASK-13

let company = " Stackly IT ";

console.log(company.toUpperCase());

console.log(company.toLowerCase());

console.log(company.trim());

console.log(company.replace("IT", "Software"));

console.log(company.includes("Stackly"));

console.log(company.trim().split(" "));

// TASK-14

let timer = setInterval(() => {
    let now = new Date();

    console.log(now.toLocaleTimeString());
}, 1000);

setTimeout(() => {
    clearInterval(timer);
    console.log("Clock Stopped");
}, 10000);


// TASK-15


fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(data => {

    data.forEach(product => {
        console.log(product.title);
    });

    data.forEach(product => {
        console.log(product.price);
    });

    let costly = data.filter(product => product.price > 100);
    console.log(costly);

    console.log("Total Products:", data.length);

    let categories = data.map(product => product.category);
    console.log(categories);
});








// MINI PROJECT


//let employees = [
    { id: 101, name: "Naveen", salary: 30000 },
    { id: 102, name: "John", salary: 45000 },
    { id: 103, name: "Arun", salary: 60000 }
];

function viewEmployees() {
    console.table(employees);
}

function searchEmployee(id) {
    return employees.find(emp => emp.id === id);
}

function addBonus() {
    employees = employees.map(emp => ({
        ...emp,
        salary: emp.salary + 5000
    }));
}

function highestSalary() {
    return Math.max(...employees.map(emp => emp.salary));
}

function lowestSalary() {
    return Math.min(...employees.map(emp => emp.salary));
}

function totalSalary() {
    return employees.reduce((sum, emp) => {
        return sum + emp.salary;
    }, 0);
}

function salaryAbove40k() {
    return employees.filter(emp => emp.salary > 40000);
}

function report() {
    console.log(`
Employee Report
Date : ${new Date().toLocaleString()}
Total Salary : ${totalSalary()}
Highest Salary : ${highestSalary()}
Lowest Salary : ${lowestSalary()}
`);
}

viewEmployees();
console.log(searchEmployee(102));
addBonus();
console.log(salaryAbove40k());
report();

fetch("https://fakestoreapi.com/users")
.then(res => res.json())
.then(data => console.log(data));