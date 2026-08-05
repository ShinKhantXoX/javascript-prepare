//Task Queue (Macrotask Queue)
// When a Web API finishes, its callback goes into the Task Queue.
console.log(1);

setTimeout(() => {
    console.log(2);
}, 1000);

console.log(3);

//Even though timeout is 0, it still waits until the current stack is empty.