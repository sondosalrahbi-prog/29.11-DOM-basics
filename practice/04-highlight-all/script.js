// Task 4: highlightAll (Easy)
// Highlight every card on the page.
//
// - Select all cards with querySelectorAll.
// - Use a loop and classList.add.
// - The class "highlight" is already in the CSS.
//
// Expected result:
// All three cards have a yellow background.

// your code


const cards = document.querySelectorAll(".card");
cards.forEach(c => c.classList.add("highlight")) 