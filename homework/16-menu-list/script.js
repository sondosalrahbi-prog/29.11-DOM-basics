// Task 16: menuList (Medium)
// Show the dishes from the array in the cards that are already on the page.
//
// - Select all cards and loop over the array.
// - Card number i shows dish number i as "name - price OMR".
// - If a dish is not available, add the class "sold-out" to its card.
//
// Expected result:
// The cards show "Soup - 2 OMR", "Rice - 3 OMR", "Fish - 6 OMR".
// Only the Rice card is grey.

const dishes = [
  { name: "Soup", price: 2, available: true },
  { name: "Rice", price: 3, available: false },
  { name: "Fish", price: 6, available: true },
];

// your code
let index = 0;

const card = document.querySelectorAll(".card")

card.forEach((c, index)  =>  {
   c.textContent = `${dishes[index].name} - ${dishes[index].price} OMR`;
 if (dishes[index].available === false) {
        c.classList.add("sold-out");
}
}

);