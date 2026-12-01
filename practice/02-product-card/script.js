// Task 2: productCard (Easy)
// Show the data of the product object inside the card.
//
// - Select the elements with querySelector.
// - Do not change the product object.
// - The price text is the number, a space and "OMR".
//
// Expected result:
// The card shows "Keyboard", "12 OMR" and "In stock: 5".

const product = { name: "Keyboard", price: 12, stock: 5 };

//name
document.querySelector(".name").textContent = `${product.name}`;
//price
const price = document.querySelector(".price");
price.textContent = `${product.price} OMR`;
//stock
document.querySelector(".stock").textContent = `${product.stock}`;



