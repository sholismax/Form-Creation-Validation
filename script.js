document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registration-form");
    const feedbackDiv = document.getElementById("form-feedback");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        let errors = [];

        // Username validation
        if (username.length < 3) {
            errors.push("Username must be at least 3 characters long.");
        }

        // Email validation (very basic)
        if (!email.includes("@") || !email.includes(".") || email.length < 5) {
            errors.push("Enter a valid email address.");
        }

        // Password validation
        if (password.length < 6) {
            errors.push("Password must be at least 6 characters long.");
        }

        // Display feedback
        if (errors.length > 0) {
            feedbackDiv.style.display = "block";
            feedbackDiv.style.backgroundColor = "#ffbaba";
            feedbackDiv.style.color = "#d8000c";
            feedbackDiv.innerText = errors.join("\n");
        } else {
            feedbackDiv.style.display = "block";
            feedbackDiv.style.backgroundColor = "#d4edda";
            feedbackDiv.style.color = "#155724";
            feedbackDiv.innerText = "Registration successful!";
            
            form.reset(); // Clear form fields
        }
    });
});
