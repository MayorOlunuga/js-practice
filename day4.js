// 1. A basic function
function greet(name) {
    return `Hello, ${name}!`;
}

console.log(greet("Mayowa"));
console.log(greet("Oyin"));

//2. Multiple parameters
function add(a, b) {
    return a + b;
}

const result = add(5, 7);
console.log(result);

//3. Arrow function (same idea, shorter style)
const multiply = (x, y) => {
    return x * y;
};

//4. Even shorter for one line functions
const square = (n) => n * n;
console.log(multiply(3, 4));
console.log(square(6));

//5. Default parameters
function welcome(name = "friend") {
  return `Welcome, ${name}`;
}

console.log(welcome());
console.log(welcome("Mayowa"));

//5. Functions can use other functions
function isAdult(age) {
    return age >= 18;
}

function checkVoter(name, age) {
    if (isAdult(age)) {
        return (`${name} can vote.`);
    } else {
        return (`${name} cannot vote.`);
    }
}
    console.log(checkVoter("Mayowa", 21));