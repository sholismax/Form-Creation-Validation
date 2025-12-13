document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("registration-form");
    const feedbackDiv = document.getElementById("form-feedback");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        let errors = [];

        // Username validation
        if (username.length < 3) {
            errors.push("Username must be at least 3 characters long.");
        }

        // Email validation (basic check)
        if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
            errors.push("Please enter a valid email address.");
        }

        // Password validation
        if (password.length < 6) {
            errors.push("Password must be at least 6 characters long.");
        }

        // Show feedback
        feedbackDiv.style.display = "block";

        if (errors.length > 0) {
            feedbackDiv.style.backgroundColor = "#ffbaba";
            feedbackDiv.style.color = "#d8000c";
            feedbackDiv.innerText = errors.join("\n");
        } else {
            feedbackDiv.style.backgroundColor = "#d4edda";
            feedbackDiv.style.color = "#155724";
            feedbackDiv.innerText = "Registration successful!";
            form.reset();
        }
    });
});