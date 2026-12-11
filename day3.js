const age = 17;

if (age >= 18) {
  console.log("You can vote.");
} else {
  console.log("You are not old enough to vote.");
}

const score = 72;

if (score >= 70) {
    console.log("Grade A.");
} else if (score >= 50) {
    console.log("Grade B.");
} else {
    console.log("Grade C.");
}

// for loop
for (let i = 1; i <= 5; i++) {
  console.log("Round", i);
}

// looping through an array
const apps = ["WhatsApp", "Figma", "Instagram"];
for (let i = 0; i < apps.length; i++) {
  console.log(apps[i]);
}

// while loop
let count = 3;
while (count > 0) {
  console.log(count);
  count--;
}
console.log("Go!");

const numbers = [1, 2, 3, 4, 5];
if (numbers.includes(2) || numbers.includes(4)) {
    console.log("Even numbers found.");
} else if (numbers.includes(1) && numbers.includes(3)) {
    console.log("Odd numbers found.");
}

// FizzBuzz: loop from 1 to 30. If the number divides by 3, print Fizz; by 5, print Buzz; by both 3 and 5, print FizzBuzz; otherwise print the number. Hint: check the "both" case first.
for (let i = 1; i <= 30; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}