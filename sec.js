const data = [
    { name: "John", salary: 1200 },
    { name: "Bob", salary: 1500 },
    { name: "Alice", salary: 900 },
    { name: "Emma", salary: 1300 }
];

const findUser = data.find((data) => data.name == "Emma");
// console.log(findUser);

const fruits = [
    "apple",
    "banana",
    "apple",
    "orange",
    "banana",
    "apple"
];
const fruitsCount = fruits.reduce((acc, current) => {
    acc[current] = (acc[current] || 0) + 1
    return acc
}, {});

// console.log(fruitsCount);

const removeDuplicateData = [
    { id: 1, name: "John" },
    { id: 2, name: "Bob" },
    { id: 1, name: "John" },
    { id: 3, name: "Emma" }
  ];

  const unique = removeDuplicateData.reduce((acc, item) => {
    const exists = acc.find(user => user.id === item.id);
  
    if (!exists) {
      acc.push(item);
    }
  
    return acc;
  }, []);
  
  console.log(unique);
