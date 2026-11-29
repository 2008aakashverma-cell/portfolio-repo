// Get the comment form and popup
const commentForm = document.getElementById("commentForm");
const commentList = document.getElementById("commentList");
const modal = document.getElementById("customAlert");
const closeBtn = document.getElementById("closeModalBtn");

// Read comments saved in this browser
function getComments() {
    const savedComments = localStorage.getItem("aakashComments");

    if (savedComments === null) {
        return [];
    }

    return JSON.parse(savedComments);
}

// Show all saved comments on the page
function showComments() {
    const comments = getComments();
    commentList.innerHTML = "";

    if (comments.length === 0) {
        commentList.innerHTML = '<p class="empty-message">No comments yet. Be the first to comment!</p>';
        return;
    }

    comments.forEach(function(comment) {
        const box = document.createElement("div");
        box.className = "comment";

        const person = document.createElement("strong");
        person.textContent = comment.name;

        const words = document.createElement("p");
        words.textContent = comment.message;

        box.appendChild(person);
        box.appendChild(words);
        commentList.appendChild(box);
    });
}

// Save a new comment when the form is submitted
commentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || message === "") {
        return;
    }

    const comments = getComments();
    comments.push({ name: name, message: message });

    localStorage.setItem("aakashComments", JSON.stringify(comments));

    showComments();
    commentForm.reset();
    modal.showModal();
});

// Close the thank-you popup
closeBtn.addEventListener("click", function() {
    modal.close();
});

// Display comments when the page opens
showComments();
