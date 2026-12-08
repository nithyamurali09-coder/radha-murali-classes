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

// 3. Enquiry form: check fields, then send to Radha's email using Web3Forms
const form = document.getElementById("enquiry-form");

if (form) {
  const errorBox = document.getElementById("form-error");
  const sendButton = document.getElementById("send-btn");
  const OWNER_EMAIL = "radha77murali@gmail.com";

  function showMessage(html) {
    errorBox.style.display = "block";
    errorBox.innerHTML = html;
  }

  // If the form service cannot be reached, offer an email link
  // with the visitor's enquiry already filled in.
  function emailFallback() {
    const data = new FormData(form);
    const body =
      "Name: " + data.get("name") +
      "\nEmail: " + data.get("email") +
      "\nPhone: " + (data.get("phone") || "-") +
      "\nLearner's age: " + (data.get("learner_age") || "-") +
      "\nInterested in: " + data.get("service") +
      "\n\n" + data.get("message");
    const subject = encodeURIComponent("Website enquiry");
    const text = encodeURIComponent(body);
    // Opens Gmail in the browser (works without an email app installed)
    const gmailLink =
      "https://mail.google.com/mail/?view=cm&fs=1&to=" + OWNER_EMAIL +
      "&su=" + subject + "&body=" + text;
    // Opens the computer's own email app (Outlook, Mail, etc.)
    const mailtoLink =
      "mailto:" + OWNER_EMAIL + "?subject=" + subject + "&body=" + text;
    showMessage(
      "Sorry, the form could not be sent right now. Your message is ready to send by email:<br />" +
      '<a href="' + gmailLink + '" target="_blank" rel="noopener" class="btn" style="margin:0.6rem 0.4rem 0.4rem 0">Send with Gmail</a>' +
      '<a href="' + mailtoLink + '" class="btn outline" style="margin:0.6rem 0 0.4rem">Use my email app</a>' +
      "<br />Or write directly to " + OWNER_EMAIL + "."
    );
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault(); // we send the form ourselves below

    // a) Check required fields
    let firstProblem = null;
    form.querySelectorAll("[required]").forEach(function (field) {
      const ok = field.value.trim() !== "" && field.checkValidity();
      field.classList.toggle("invalid", !ok);
      if (!ok && !firstProblem) {
        firstProblem = field;
      }
    });

    if (firstProblem) {
      showMessage("Please fill in the highlighted fields with valid details.");
      firstProblem.focus();
      return;
    }

    errorBox.style.display = "none";
    sendButton.disabled = true;
    sendButton.textContent = "Sending...";

    // b) Send the form data to Web3Forms, which emails it to Radha
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();

      if (result.success) {
        window.location.href = "thanks.html";
      } else {
        emailFallback();
      }
    } catch (error) {
      emailFallback(); // no internet, or the service is down
    } finally {
      sendButton.disabled = false;
      sendButton.textContent = "Send Enquiry";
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
