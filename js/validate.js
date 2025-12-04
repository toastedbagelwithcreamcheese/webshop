document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("contactForm");
    
    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();
            let isValid = true;

            const nameInput = document.getElementById("name");
            const nameError = nameInput.nextElementSibling;
            if (nameInput.value.trim() === "") {
                nameInput.classList.add("input-error");
                nameError.style.display = "block";
                isValid = false;
            } else {
                nameInput.classList.remove("input-error");
                nameError.style.display = "none";
            }

            const emailInput = document.getElementById("email");
            const emailError = emailInput.nextElementSibling;
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInput.value)) {
                emailInput.classList.add("input-error");
                emailError.style.display = "block";
                isValid = false;
            } else {
                emailInput.classList.remove("input-error");
                emailError.style.display = "none";
            }

            const topicSelect = document.getElementById("topic");
            const topicError = topicSelect.nextElementSibling;
            if (topicSelect.value === "") {
                topicSelect.classList.add("input-error");
                topicError.style.display = "block";
                isValid = false;
            } else {
                topicSelect.classList.remove("input-error");
                topicError.style.display = "none";
            }

            const termsCheckbox = document.getElementById("terms");
            const termsError = termsCheckbox.nextElementSibling.nextElementSibling;
            if (!termsCheckbox.checked) {
                termsError.style.display = "block";
                isValid = false;
            } else {
                termsError.style.display = "none";
            }

            if (isValid) {
                document.getElementById("successMessage").classList.remove("hidden");
                form.reset();
            }
        });
    }
});