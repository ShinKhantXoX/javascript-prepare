// Shallow Copy

// Copies only the first level.

// Nested objects are still shared.

const user = {
    name: "John",
    address: {
        city: "NY"
    }
};

const copy = { ...user };

copy.address.city = "London";

// console.log(user.address.city);
// console.log(user);

// Shallow Copy Methods
// Spread

// const copy = { ...user };

// Object.assign
const copy2 = Object.assign({}, user);
copy2.address.city = "Paris";
// console.log(user);

// Array Spread
let arr = [1, 2, 3, 4, 5];
const arrCopy = [...arr];
// console.log(arrCopy);
// -------------------------
// Deep Copy
// Creates completely independent nested objects.

const original = {
    address: {
        city: "NY"
    }
};

const clone = structuredClone(original);
clone.address.city = "London";

console.log(original.address.city); // NY
console.log(clone.address.city); // London