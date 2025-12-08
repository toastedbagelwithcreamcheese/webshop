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

            const phoneInput = document.getElementById("phone");
            const phoneError = phoneInput.nextElementSibling;
            const phonePattern = /^[0-9+]+$/;
            if (phoneInput.value.trim() !== "") {
                if (!phonePattern.test(phoneInput.value)) {
                    phoneInput.classList.add("input-error");
                    if(phoneError) phoneError.style.display = "block";
                    isValid = false;
                } else {
                    phoneInput.classList.remove("input-error");
                    if(phoneError) phoneError.style.display = "none";
                }
            } else {
                phoneInput.classList.remove("input-error");
                if(phoneError) phoneError.style.display = "none";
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

            const dateInput = document.getElementById("date");
            const dateError = dateInput.nextElementSibling;
            
            if (dateInput.value !== "") {
                const selectedDate = new Date(dateInput.value);
                const today = new Date();
                today.setHours(0, 0, 0, 0); 
                
                if (selectedDate < today) {
                    dateInput.classList.add("input-error");
                    if(dateError) dateError.style.display = "block";
                    isValid = false;
                } else {
                    dateInput.classList.remove("input-error");
                    if(dateError) dateError.style.display = "none";
                }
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