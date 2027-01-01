const contactForm = document.getElementById("contact-form");
const menuToggle = document.getElementById("menu-toggle");
const nav = document.querySelector("nav");
const navLinks = document.querySelectorAll("nav a");
const darkModeToggle = document.getElementById("dark-mode-toggle");


contactForm.addEventListener("submit", function (event) {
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

menuToggle.addEventListener("click", function () {
    nav.classList.toggle("active");

    if (nav.classList.contains("active")) {
        menuToggle.textContent = "X";
    } else {
        menuToggle.textContent = "☰"
    }
});

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {

        nav.classList.remove("active");
        menuToggle.textContent = "☰";

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });
});



const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}


darkModeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode")

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark")
    }
    else {
        localStorage.setItem("theme", "light")
    }

})

const scrollProgress = document.getElementById("scroll-progress");

window.addEventListener("scroll", function() {
    const scrollTop = window.scrollY;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;

    const scrollPercentage = (scrollTop / documentHeight) * 100;

    scrollProgress.style.width = scrollPercentage + "%";
})

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

