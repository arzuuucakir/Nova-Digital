const contactForm = document.getElementById("contact-form");
const menuToggle = document.getElementById("menu-toggle");
const nav = document.querySelector("nav");
const navLinks = document.querySelectorAll("nav a");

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

menuToggle.addEventListener("click", function() {
    nav.classList.toggle("active");
});

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        nav.classList.remove("active");
    });
});