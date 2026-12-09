// Week 3: Interactive Portfolio Features

const themeToggleBtn = document.getElementById("theme-toggle");
const contactForm = document.getElementById("contact-form");
const emailInput = document.getElementById("contact-email");
const emailError = document.getElementById("email-error");
const formStatus = document.getElementById("form-status");
const backToTopBtn = document.getElementById("back-to-top");

// 1. Dark / Light Mode Toggle
function toggleTheme() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.documentElement.removeAttribute("data-theme");
    themeToggleBtn.textContent = "Dark Mode";
    themeToggleBtn.setAttribute("aria-pressed", "false");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggleBtn.textContent = "Light Mode";
    themeToggleBtn.setAttribute("aria-pressed", "true");
  }
}

themeToggleBtn.addEventListener("click", toggleTheme);

// 2. Contact Form Email Validation
function validateEmailValue(value) {
  const trimmed = value.trim();
  if (trimmed === "") {
    return "Email address is required.";
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmed)) {
    return "Please enter a valid email address (e.g., name@example.com).";
  }
  return "";
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const errorMsg = validateEmailValue(emailInput.value);

  if (errorMsg) {
    emailError.textContent = errorMsg;
    emailInput.setAttribute("aria-invalid", "true");
    formStatus.textContent = "";
    emailInput.focus();
    return;
  }

  emailError.textContent = "";
  emailInput.removeAttribute("aria-invalid");
  formStatus.textContent = "Thank you! Your message has been validated and prepared.";
  contactForm.reset();
});

emailInput.addEventListener("input", () => {
  if (emailError.textContent !== "") {
    const errorMsg = validateEmailValue(emailInput.value);
    if (!errorMsg) {
      emailError.textContent = "";
      emailInput.removeAttribute("aria-invalid");
    }
  }
});

// 3. Back to Top Button on Scroll
function handleScroll() {
  if (window.scrollY > 250) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
}

window.addEventListener("scroll", handleScroll, { passive: true });

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
