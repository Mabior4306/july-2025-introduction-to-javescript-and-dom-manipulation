// --- Part 1: Variable Declarations and Conditionals ---
let userName = '';
let userAge = 18;

if (userAge >= 18) {
  console.log("User is an adult.");
} else {
  console.log("User is a minor.");
}

// --- Part 2: Custom Functions ---
function greetUser() {
  userName = document.getElementById('nameInput').value;
  const greeting = "Hello, " + userName + "!";
  document.getElementById('greetingText').textContent = greeting;
}

function multiplyNumbers(a, b) {
  return a * b;
}

// Example usage:
console.log("5 x 3 =", multiplyNumbers(5, 3));

// --- Part 3: Loops ---
// For loop example
for (let i = 1; i <= 5; i++) {
  console.log("For loop count:", i);
}

// While loop example
let j = 1;
while (j <= 3) {
  console.log("While loop count:", j);
  j++;
}

// --- Part 4: DOM Interactions ---
// 1. Change the title text
document.getElementById('main-title').textContent = "JavaScript DOM Project";

// 2. Create and add list items to UL
const numberList = document.getElementById('numberList');
for (let i = 1; i <= 3; i++) {
  const listItem = document.createElement('li');
  listItem.textContent = `Number ${i}`;
  numberList.appendChild(listItem);
}

// 3. Log the user's name input when changed
document.getElementById('nameInput').addEventListener('input', function() {
  console.log("User is typing:", this.value);
});
