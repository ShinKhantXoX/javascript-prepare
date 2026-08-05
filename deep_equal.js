// Deep equality checks whether two objects have the same structure and values, 
// not whether they reference the same object.

const obj1 = {
    name: "John",
    age: 25
};

const obj2 = {
    name: "John",
    age: 25
};

console.log(obj1 === obj2); // false
// Becasue they are different reference objects in memory.
// But deep quality should return true
// javascript doesn't have a built in function of isEqual, so we can create our own function to check deep equality.
function isEqual(a, b) {
    if (a === b) {
        return true;
    }

    if (
        typeof a !== "object" ||
        typeof b !== "object" ||
        a === null ||
        b === null
    ) {
        return false;
    }

    const keysA = Object.keys(a);
    const keysB = Object.keys(b);

    if (keysA.length !== keysB.length) {
        return false;
    }

    for (const key of keysA) {
        if (!keysB.includes(key)) {
            return false;
        }

        if (!isEqual(a[key], b[key])) {
            return false;
        }
    }

    return true;
}
console.log(isEqual(obj1, obj2)); // true