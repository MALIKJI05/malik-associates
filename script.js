// Hamburger menu toggle for mobile nav
const menuToggle = document.getElementById("menu-toggle");
const navUl = document.querySelector(".navbar nav ul");

menuToggle.addEventListener("click", () => {
  navUl.classList.toggle("active");
});

// Smooth scrolling for navbar links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    navUl.classList.remove("active"); // Close menu on click
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// Fade-in sections on scroll
const sections = document.querySelectorAll(".section, .hero-content");

function revealSections() {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < triggerBottom) {
      section.style.opacity = 1;
      section.style.transform = "translateY(0)";
    }
  });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);

// EmailJS contact form submission
const form = document.getElementById("contact-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  emailjs
    .sendForm("service_d9fmc9l", "template_83juf8o", this)
    .then(
      () => {
        alert(
          "Message sent successfully! Thank you, Er. Sameer will get back to you."
        );
        form.reset();
      },
      error => {
        alert("Failed to send message. Please try again later.");
        console.error("EmailJS error:", error);
      }
    );
});