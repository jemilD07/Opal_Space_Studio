document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('.submit-button');
        const originalText = submitBtn.innerHTML;

        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        const formData = new FormData(contactForm);
        const formObject = {};
        formData.forEach((value, key) => {
            formObject[key] = value;
        });

        // Use comprehensive parameter mapping to avoid 412 Precondition Failed 
        // caused by mismatched variable names in the EmailJS dashboard template.
        const templateParams = {
            name: formObject.name,
            from_name: formObject.name,
            user_name: formObject.name,
            email: formObject.email,
            reply_to: formObject.email,
            user_email: formObject.email,
            phone: formObject.phone,
            contact_number: formObject.phone,
            service: formObject.service,
            message: formObject.message,
        };

        // 3. Store in Google Sheets via Make.com
        // We do this BEFORE the email sending to ensure leads are never lost 
        // even if the EmailJS service is temporarily disconnected.
        sendToGoogleSheet(formObject);

        // 1. Send inquiry email to the studio
        emailjs.send("service_d6xmcnl", "template_5mx562w", templateParams).then(
            function () {
                // Success state
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully!';
                submitBtn.style.background = '#28a745';
                submitBtn.style.borderColor = '#28a745';

                // 2. Send thank-you email to the user
                sendThankYouEmail(formObject);

                contactForm.reset();

                // Reset button after 3 seconds
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                    submitBtn.style.borderColor = '';
                    submitBtn.disabled = false;
                }, 3000);
            },
            function (error) {
                alert("Failed to send message. Please try again.");
                console.error("EmailJS error:", error);

                // Reset button on failure
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        );
    });
});

function sendThankYouEmail(data) {
    const thankYouData = {
        to_name: data.name,
        to_email: data.email,
        selected_service: data.service,
        thank_message: `Thank you, ${data.name}, for choosing our ${data.service} service. We're thrilled to embark on this creative journey with you! Expect nothing short of timeless elegance.`
    };

    emailjs.send("service_d6xmcnl", "template_1zlzkiq", thankYouData)
        .then(() => {
            console.log("Thank-you email sent to user");
        })
        .catch((error) => {
            console.error("Error sending thank-you email:", error);
        });
}

function sendToGoogleSheet(data) {
    fetch("https://hook.us2.make.com/nn3qu23ucx1746oy8pemg94xzpnwhwca", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
        .then(() => console.log("Stored in Google Sheet"))
        .catch(err => console.error("Error storing in sheet", err));
}

// Add form validation
document.getElementById('contactForm').addEventListener('input', (e) => {
    const input = e.target;
    const isValid = input.checkValidity();

    if (isValid) {
        input.style.borderColor = '#4CAF50';
    } else {
        input.style.borderColor = input.value ? '#f44336' : '#ddd';
    }
});