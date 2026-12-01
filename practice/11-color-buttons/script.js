// Task 11: colorButtons (Medium)
// Each button paints the box in its own color.
//
// - Select all buttons with querySelectorAll and add a listener to each one in a loop.
// - The button text is the color name, so you can use it as the value.
//
// Expected result:
// Click "green": the box is green and the paragraph shows "Color: green".
// The other buttons work the same way.

// your code
const btns = document.querySelectorAll(".color-btn");
const box = document.getElementById("box")
const label = document.querySelector("#label")

btns.forEach(btn => 
    btn.addEventListener("click", () => {
        box.style.backgroundColor = btn.textContent;
        label.textContent = `Color: ${btn.textContent}`
    


}))
