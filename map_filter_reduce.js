// map()

// Creates a new array by transforming every element.

// const numbers = [1,2,3,4];

// const doubled = numbers.map(num => num * 2);
// console.log(doubled); // [2,4,6,8]

// -----------------------------
// filter()

// Returns a new array containing only elements that satisfy a condition.

// const numbers = [1, 2, 3, 4];

// const even = numbers.filter(num => num % 2 === 0);

// console.log(even);

// -----------------------------

// reduce()

// Reduces an array to a single value.

const numbers = [1, 2, 3, 4];

const sum = numbers.reduce((accumulator, current) => accumulator + current, 0);
// console.log(sum); // 10
// ----------------------------
// Count occurrences
const fruits = ["apple", "banana", "apple"];

const result = fruits.reduce((acc, fruit) => {
    acc[fruit] = (acc[fruit] || 0) + 1;
    return acc;
}, {});

// console.log(result);
// ---------------------------
const users = [
    { name: "John", role: "Admin" },
    { name: "Bob", role: "User" },
    { name: "Jane", role: "Admin" }
];

const grouped = users.reduce((acc, user) => {
    if (!acc[user.role]) {
        acc[user.role] = [];
    }

    acc[user.role].push(user);

    return acc;
}, {});