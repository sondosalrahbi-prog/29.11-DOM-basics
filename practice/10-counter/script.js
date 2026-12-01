// Task 10: counter (Medium)
// Make a counter with three buttons.
//
// - Keep the number in a variable outside the listeners.
// - "+" adds 1, "-" removes 1, "Reset" sets 0.
// - The number never goes below 0.
//
// Expected result:
// "+" three times shows 3, then "-" shows 2.
// "Reset" shows 0, and "-" keeps it at 0.

// your code

let counter = 0

// const btn = document.querySelectorAll("#button");
const count = document.querySelector("#count");
const minus = document.querySelector("#minus");
const plus = document.querySelector("#plus");
const reset = document.querySelector("#reset");

minus.addEventListener("click", () => {
    if (counter == 0) {
        count.textContent = counter
    }
    else {
        --counter
        count.textContent = counter
    }


})

plus.addEventListener("click", () => {
    ++counter
    count.textContent = counter

})
reset.addEventListener("click", () => {
    counter = 0
    count.textContent = 0

})
