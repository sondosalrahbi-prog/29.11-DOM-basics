// Task 14: likeButton (Medium)
// The user can like and unlike the post.
//
// - The post starts with 10 likes.
// - A click on a not liked post adds 1, the class "liked" and the text "Liked".
// - A click on a liked post removes 1, removes the class and shows "Like".
//
// Expected result:
// Click: 11 likes, red button "Liked".
// Click again: 10 likes, button "Like".

let likes = 10;


const likeBtn = document.getElementById("like-btn");
const likesSpan = document.getElementById("likes");
let isLiked = false;

likesSpan.textContent = likes;

likeBtn.addEventListener("click", function() {

    if (isLiked === false) {
        likes++;
        likeBtn.classList.add("liked");
        likeBtn.textContent = "Liked";
        isLiked = true;
    } else {
        likes--;
        likeBtn.classList.remove("liked");
        likeBtn.textContent = "Like";
        isLiked = false;
    }

    likesSpan.textContent = likes;

});