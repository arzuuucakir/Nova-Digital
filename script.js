const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event){
    event.preventDefault();
    alert("Thank you! Your message has been recevied.")
    contactForm.reset();
})

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
});

revealElements.forEach((element) => {
    observer.observe(element);
});