// script.js — small interactive features for every page

// 1. Mobile menu: show/hide the nav links when the ☰ button is tapped
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "✕" : "☰";
  });
}

// 2. Footer year updates automatically
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// 3. Enquiry form: check required fields before sending
const form = document.getElementById("enquiry-form");

if (form) {
  // After sending, FormSubmit redirects visitors to our own thank-you page.
  // Building the address here means it works both locally and on GitHub Pages.
  const nextField = form.querySelector('input[name="_next"]');
  nextField.value = new URL("thanks.html", window.location.href).href;

  const errorBox = document.getElementById("form-error");

  form.addEventListener("submit", function (event) {
    let firstProblem = null;

    form.querySelectorAll("[required]").forEach(function (field) {
      const ok = field.value.trim() !== "" && field.checkValidity();
      field.classList.toggle("invalid", !ok);
      if (!ok && !firstProblem) {
        firstProblem = field;
      }
    });

    if (firstProblem) {
      event.preventDefault(); // stop sending
      errorBox.style.display = "block";
      errorBox.textContent = "Please fill in the highlighted fields with valid details.";
      firstProblem.focus();
    } else {
      errorBox.style.display = "none";
    }
  });

  // Remove the red border as soon as the user fixes a field
  form.querySelectorAll("[required]").forEach(function (field) {
    field.addEventListener("input", function () {
      if (field.value.trim() !== "" && field.checkValidity()) {
        field.classList.remove("invalid");
      }
    });
  });
}
