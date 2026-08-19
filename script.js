// 1. Target the live layout components from the HTML
const counterDisplay = document.getElementById('counter-display');
const btnDecrease = document.getElementById('btn-decrease');
const btnReset = document.getElementById('btn-reset');
const btnIncrease = document.getElementById('btn-increase');

// 2. Start our tracking memory at zero
let currentCount = 0;

// 3. Listen for clicks on the Increase button
btnIncrease.addEventListener('click', () => {
    currentCount++; // Adds 1
    counterDisplay.textContent = currentCount; // Updates screen
});

// 4. Listen for clicks on the Reset button
btnReset.addEventListener('click', () => {
    currentCount = 0; // Sets memory to 0
    counterDisplay.textContent = currentCount; // Updates screen
});

// 5. Listen for clicks on the Decrease button with a rule restriction
btnDecrease.addEventListener('click', () => {
    // SECURITY CHECK: Only subtract if the number is strictly greater than 0
    if (currentCount > 0) {
        currentCount--; // Subtracts 1
        counterDisplay.textContent = currentCount; // Updates screen
    } else {
        console.log("Boundary block: Counter cannot go below zero.");
    }
});
