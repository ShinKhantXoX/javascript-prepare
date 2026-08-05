
// async await
async function getUsers() {
    try {

        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await res.json();
        console.log(data);

    } catch (err) {
        console.log(err);
    }
}

// Promise style
fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.log(err));