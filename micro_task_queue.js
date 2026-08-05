// Microtasks have higher priority than the Task Queue.
// Example of Microtask Queue
// Promise.then
// catch
// finally
// queueMicrotask
// MutationObserver
console.log(1);

// Web API
setTimeout(() => {
    console.log(3);
}, 0);

// Microtask Queue
Promise.resolve().then(() => {
    console.log(2);
});

console.log(4);