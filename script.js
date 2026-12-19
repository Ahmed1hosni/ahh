// ===== Warm-up: change the heading =====
const heading = document.querySelector("#hero h1");
const headingButton = document.querySelector("#heading-btn");
headingButton.addEventListener("click", function () {
  heading.textContent = "I build interactive websites!";
});

// ===== Feature 1: Dark / Light mode =====
const themeButton = document.querySelector("#theme-btn");
themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    themeButton.textContent = "Light Mode";
  } else {
    themeButton.textContent = "Dark Mode";
  }
});

// ===== Feature 2: Read More / Show Less =====
const bioMore = document.querySelector("#bio-more");
const bioButton = document.querySelector("#bio-btn");
bioButton.addEventListener("click", function () {
  bioMore.classList.toggle("hidden");
  if (bioMore.classList.contains("hidden")) {
    bioButton.textContent = "Read More";
  } else {
    bioButton.textContent = "Show Less";
  }
});

// ===== Feature 3: Click a skill =====
const skillPreview = document.querySelector("#skill-preview");
function showSkill(skill) {
  skillPreview.textContent = "Selected skill: " + skill;
}

// ===== Optional feature 4: Contact form validation =====
// ===== Optional feature 4: Contact form =====
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#user-name");
const emailInput = document.querySelector("#user-email");
const messageInput = document.querySelector("#user-message");
const formStatus = document.querySelector("#form-status");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  if (nameInput.value.trim() === "" ||
      emailInput.value.trim() === "" ||
      messageInput.value.trim() === "") {
    formStatus.textContent = "Please fill in every field.";
    return;
  }
  if (!emailInput.checkValidity()) {
    formStatus.textContent = "Please enter a valid email.";
    return;
  }

  formStatus.textContent = "Sending...";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });

    if (response.ok) {
      formStatus.textContent = "Thank you, " + nameInput.value + "! Your message was sent.";
      form.reset();
    } else {
      formStatus.textContent = "Something went wrong. Please try again.";
    }
  } catch (error) {
    formStatus.textContent = "Network error. Please try again.";
  }
});
