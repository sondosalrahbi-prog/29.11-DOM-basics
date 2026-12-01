// Task 7: helloButton (Easy)
// Show a message when the button is clicked.
//
// - Use addEventListener with "click".
// - Change the text only after the click.
//
// Expected result:
// Before the click the paragraph shows "...".
// After the click it shows "Hello, student!".

// your code

const button = document.querySelector("#hello-btn");
const message = document.querySelector("#message")
button.addEventListener("click", () => {
    console.log("Button clicked");
    message.textContent = "Hello, student!"
});

