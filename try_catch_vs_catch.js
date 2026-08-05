// try/catch

// Works with:

// Synchronous code
// async/await

// Example (Synchronous)

// try {
//     const result = JSON.parse("{");
//     console.log(result);
// } catch (err) {
//     console.log(err.message);
// }

// ---------------------

// async/await

async function getUsers() {
    try {
        const response = await fetch("/https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Request failed");
        }

        const data = await response.json();

        return data;
    } catch (err) {
        console.error(err.message);
    }
}

// --------------------
// catch promise

fetch("/users")
    .then(res => res.json())
    .then(console.log)
    .catch(err => {
        console.error(err);
    });

    // I use try/catch when working with async/await because it's more readable and can handle multiple awaited operations 
    // together. I use .catch() when working directly with Promise chains. 
    // A normal try/catch cannot catch a rejected Promise unless it's awaited.