function one() {
    console.log("one");
}

function two() {
    one();
    console.log("two");
}

two();
// execution two - one
// output one - two after the execution finished, it is removed from the call stack

