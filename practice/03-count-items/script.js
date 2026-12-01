// Task 3: countItems (Easy)
// Show how many items are in the list.
//
// - Select all items with querySelectorAll.
// - Do not write the number by hand. Use length.
//
// Expected result:
// The paragraph shows "Items: 4".
// If you add one more <li> in index.html, it shows "Items: 5".

// your code



const items = document.querySelectorAll(".item");
const total = items.length;

document.querySelector("#count").textContent = `Items: ${total}`



