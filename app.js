const prompt = require("prompt-sync")();

const x = Math.floor(Math.random() * 100) + 1;

console.log("Welcome to the Number Guessing Game!");
console.log("I'm thinking of a number between 1 and 100.");
console.log("Please select the difficulty level:");
console.log("1. Easy (10 chances)");
console.log("2. Medium (5 chances)");
console.log("3. Hard (3 chances)");

let num;
while (true) {
  num = Number(prompt("Enter your choice (1-3): "));
  if (Number.isInteger(num) && num >= 1 && num <= 3) {
    break;
  }
  console.log("Invalid choice. Please enter 1, 2, or 3.");
}

let chances;
if (num === 1) {
  console.log("Great! You selected Easy (10 chances).");
  chances = 10;
} else if (num === 2) {
  console.log("Great! You selected Medium (5 chances).");
  chances = 5;
} else {
  console.log("Great! You selected Hard (3 chances).");
  chances = 3;
}

// Guessing loop
let attempts = 0;
let won = false;

while (attempts < chances) {
  const guess = Number(prompt(`Enter your guess (${chances - attempts} left): `));

  if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
    console.log("Invalid! Enter a whole number between 1 and 100.");
    continue;
  }

  attempts++;

  if (guess === x) {
    console.log(`Congratulations! You guessed the correct number in ${attempts} attempts.`);
    won = true;
    break;
  } else if (guess < x) {
    console.log(`Incorrect! The number is greater than ${guess}.`);
  } else {
    console.log(`Incorrect! The number is less than ${guess}.`);
  }
}

if (!won) {
  console.log(`Game over! You ran out of chances. The number was ${x}.`);
}