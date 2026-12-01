// Task 15: tickets (Medium)
// Sell tickets until none are left.
//
// - There are 3 tickets at the start.
// - Every click sells one ticket and updates the text.
// - When no tickets are left: disable the button and change its text to "Sold out".
//
// Expected result:
// One click: "Tickets left: 2".
// Three clicks: "Tickets left: 0", the button is disabled and says "Sold out".

// your code

let tickets = 3;

const left = document.getElementById("left");
const btn = document.querySelector("#buy");

btn.addEventListener("click", () => {
     --tickets
        left.textContent = `Tickets left: ${tickets}`;
    if (tickets === 0) {
        btn.disabled = true;
         btn.textContent = "Sold out";
    } else {
       
    }
})