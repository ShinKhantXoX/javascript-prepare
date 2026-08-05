const data = [
    {
      "id": 1,
      "name": "John",
      "department": "IT",
      "salary": 1200,
      "age": 28
    },
    {
      "id": 2,
      "name": "Alice",
      "department": "HR",
      "salary": 900,
      "age": 24
    },
    {
      "id": 3,
      "name": "Bob",
      "department": "IT",
      "salary": 1500,
      "age": 30
    },
    {
      "id": 4,
      "name": "David",
      "department": "Finance",
      "salary": 1100,
      "age": 35
    },
    {
      "id": 5,
      "name": "Emma",
      "department": "HR",
      "salary": 1300,
      "age": 27
    }
];

const employeerSalarybySorting = data.sort((a,b) => a.salary - b.salary);
// console.log(employeerSalarybySorting);
const employeerSalarybySortingDesc = data.sort((a,b) => b.salary - a.salary);
// console.log(employeerSalarybySortingDesc);
const employeerNamebySorting = data.sort((a,b) => a.name.localeCompare(b.name));
// console.log(employeerNamebySorting);
const employeerAgbySorting = data.sort((a,b) => a.age - b.age);
// console.log(employeerAgbySorting);
const employeerDepartmentBySorting = data.sort((a,b) => a.department.localeCompare(b.department));
// console.log(employeerDepartmentBySorting);
const employeerDeparmentByGrouping = Object.groupBy(data, data => data.department);
// console.log(employeerDeparmentByGrouping);
const grouped = Object.groupBy(data, employee => employee.department);

for (const department in grouped) {
    grouped[department].sort((a, b) => b.salary - a.salary);
}

console.log(grouped);