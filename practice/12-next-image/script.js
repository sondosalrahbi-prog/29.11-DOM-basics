// Task 12: nextImage (Medium)
// The button shows the next picture. After the last one it starts again.
//
// - Keep the current index in a variable.
// - Change src and alt, and show "1 / 3" style text.
// - After the last picture go back to index 0.
//
// Expected result:
// First click: Mouse and "2 / 3".
// Second click: Monitor and "3 / 3".
// Third click: Keyboard and "1 / 3".


const images = [
  { src: "images/keyboard.svg", alt: "Keyboard" },
  { src: "images/mouse.svg", alt: "Mouse" },
  { src: "images/monitor.svg", alt: "Monitor" },
];
let index = 0;

const img = document.querySelector("#photo")
const position = document.querySelector("#position")
const btn = document.querySelector("#next")


btn.addEventListener("click", () => {
  index++;
  if (index >= images.length) {
    index = 0;
  }
  img.src = images[index].src;
  img.alt = images[index].alt;

  position.textContent = `${index+1 } / ${images.length}`

})