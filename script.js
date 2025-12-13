document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("registration-form");
    const feedbackDiv = document.getElementById("form-feedback");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        let messages = [];
        let isValid = true;

        // Username validation
        if (username.length < 3) {
            isValid = false;
            messages.push("Username must be at least 3 characters long.");
        }

        // Email validation
        if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
            isValid = false;
            messages.push("Please enter a valid email address.");
        }

        // Password validation
        if (password.length < 6) {
            isValid = false;
            messages.push("Password must be at least 6 characters long.");
        }

        // Display feedback
        feedbackDiv.style.display = "block";

        if (isValid === false) {
            feedbackDiv.style.backgroundColor = "#ffbaba";
            feedbackDiv.style.color = "#d8000c";
            feedbackDiv.innerText = messages.join("\n");
        } else {
            feedbackDiv.style.backgroundColor = "#d4edda";
            feedbackDiv.style.color = "#155724";
            feedbackDiv.innerText = "Registration successful!";
            form.reset();
        }
    });
});
