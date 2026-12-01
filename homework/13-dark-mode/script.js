// Task 13: darkMode (Easy)
// The button switches the page between light and dark.
//
// - Select the body with document.querySelector("body").
// - Toggle the class "dark".
// - The button says "Dark mode" on a light page and "Light mode" on a dark page.
//
// Expected result:
// Click: the page is dark and the button says "Light mode".
// Click again: the page is light and the button says "Dark mode".

// your code


const body = document.querySelector("body")

const btn = document.querySelector("#theme-btn");
// const dark = document.querySelector(".dark");



btn.addEventListener("click", () => {
    body.classList.toggle("dark")
    if (body.classList.contains("dark")) { 
        btn.textContent = "Light mode";
    }else{
        btn.textContent = "Dark mode";

    }
   
})