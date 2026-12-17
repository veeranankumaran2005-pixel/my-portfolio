emailjs.init({
    publicKey: "yYwEqeY9hxMIT-ava"
});

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const status = document.getElementById("form-status");
        const button = contactForm.querySelector("button");

        button.disabled = true;
        button.textContent = "Sending...";

        emailjs.sendForm(
            "service_9t4juim",
            "template_r3ks9jj",
            contactForm
        ).then(function() {
            status.textContent = "Message sent successfully!";
            contactForm.reset();
            button.disabled = false;
            button.textContent = "Send Message";
        }).catch(function(error) {
            status.textContent = "Failed to send. Please try again.";
            console.error("EmailJS Error:", error);
            button.disabled = false;
            button.textContent = "Send Message";
        });
    });
}