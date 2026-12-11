document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();
            const formStatus = document.getElementById("formStatus");

            if (name.length < 2) {
                formStatus.textContent = "Please enter your full name.";
                formStatus.className = "error";
                return;
            }

            if (!email.includes("@") || !email.includes(".")) {
                formStatus.textContent = "Please enter a valid email address.";
                formStatus.className = "error";
                return;
            }

            if (message.length < 10) {
                formStatus.textContent = "Please enter a message of at least 10 characters.";
                formStatus.className = "error";
                return;
            }

            formStatus.textContent = "Thank you, " + name + "! Your message has been sent.";
            formStatus.className = "success";
            contactForm.reset();
        });
    }
});