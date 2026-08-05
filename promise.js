// 1. Promise.all Polyfill

// Promise.all([
//     Promise.resolve(1),
//     Promise.resolve(2),
//     Promise.resolve(3)
// ]).then(console.log);

// Why use Promise.resolve(promise)?
// Because Promise.all accepts both Promises and normal values.
// Promise.all([
//     1,
//     Promise.resolve(2),
//     3
// ]);
// ---------------------
// 2. Promise.race Polyfill
// Example
// Promise.race([
//     fetch("/api"),
//     timeoutPromise
// ]);

// function promiseRace(promises) {
//     return new Promise((resolve, reject) => {
//         promises.forEach(promise => {
//             Promise.resolve(promise)
//                 .then(resolve)
//                 .catch(reject);
//         });
//     });
// }

// const slow = new Promise(resolve =>
//     setTimeout(() => resolve("Slow"), 3000)
// );

// const fast = new Promise(resolve =>
//     setTimeout(() => resolve("Fast"), 1000)
// );

// promiseRace([slow, fast]).then(console.log);
// --------------------
// 3. Promise.allSettled Polyfill
// Behavior

// Waits for every Promise.

// Never rejects.

// Returns status for every Promise.

// Promise.allSettled([
//     Promise.resolve(1),
//     Promise.reject("Error")
// ]).then(console.log);

// -----------------------
// How do you cancel the Promise
// const controller = new AbortController();

// fetch("https://jsonplaceholder.typicode.com/users", {
//     signal: controller.signal
// })
//     .then(res => res.json())
//     .then(console.log)
//     .catch(err => {
//         if (err.name === "AbortError") {
//             console.log("Request cancelled");
//         } else {
//             console.error(err);
//         }
//     });

// // Cancel request
// controller.abort();

// Timeout Abort Controller
// The request is cancelled if it takes longer than 5 seconds.
const controller = new AbortController();

setTimeout(() => {
    controller.abort();
}, 5000);

fetch("https://jsonplaceholder.typicode.com/users", {
    signal: controller.signal
});

// Q: Why can't Promises be cancelled?

// Because a Promise is only a representation of a future result. 
// It doesn't control the underlying asynchronous operation. Cancellation must be implemented by 
// the API performing the work (for example, fetch with AbortController).