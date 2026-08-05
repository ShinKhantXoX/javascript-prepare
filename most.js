// Closure is a function that has access to its outer function scope even after the outer function has returned. 
// It allows the inner function to remember and access variables from the outer function.
function outer () {
    let count = 0;
    return function inner() {
        count++;
        console.log(count);
        return count;
    }
}

// const counter = outer();

// counter();
// counter();
// counter();

// this keyword
const person = {
    name: "Shin",
    work: function() {
        return `My name is ${this.name}`;
    }
}

// console.log(person.work());