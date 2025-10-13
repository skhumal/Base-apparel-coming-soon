document.addEventListener("DOMContentLoaded", () => {
  // find the form (supports multiple id names, or falls back to first form)
  const form =
    document.getElementById("email-form") ||
    document.getElementById("emailForm") ||
    document.querySelector("form");

  if (!form) {
    console.error("No form found on the page.");
    return;
  }

  // find email input
  const emailInput = document.getElementById("email");
  if (!emailInput) {
    console.error("No input with id 'email' found.");
    return;
  }

  // find or create an input wrapper (used for positioning icon)
  let inputWrapper = document.querySelector(".input-wrapper");
  if (!inputWrapper) {
    // if no .input-wrapper exists, assume the parent of the input is appropriate
    inputWrapper = emailInput.parentElement;
    inputWrapper.classList.add("input-wrapper");
  }

  // find or create error icon
  let errorIcon = document.querySelector(".error-icon");
  if (!errorIcon) {
    errorIcon = document.createElement("img");
    errorIcon.className = "error-icon";
    // adjust path to your error icon file if needed
    errorIcon.src = "images/icon-error.svg";
    errorIcon.alt = "error";
    // place icon inside input wrapper (absolute positioned via CSS)
    inputWrapper.appendChild(errorIcon);
  }

  // find or create error message (small)
  let errorMessage = document.querySelector(".error-message");
  if (!errorMessage) {
    errorMessage = document.createElement("small");
    errorMessage.className = "error-message";
    errorMessage.textContent = "Please provide a valid email";
    // place it after the input wrapper
    inputWrapper.insertAdjacentElement("afterend", errorMessage);
  }

  // email pattern (robust)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

  // helper functions to show/hide error
  function showError() {
    inputWrapper.classList.add("input-error-wrapper"); // wrapper class
    emailInput.classList.add("input-error");           // input class
    errorIcon.style.display = "block";
    errorMessage.style.display = "block";
  }

  function hideError() {
    inputWrapper.classList.remove("input-error-wrapper");
    emailInput.classList.remove("input-error");
    errorIcon.style.display = "none";
    errorMessage.style.display = "none";
  }

  // initially hide error visuals
  hideError();

  // handle form submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = emailInput.value.trim();

    console.log("Submit clicked. Email value:", value);

    if (!value || !emailPattern.test(value)) {
      console.log("Invalid email");
      showError();
      emailInput.focus();
      return;
    }

    // valid email
    console.log("Valid email, submitting (or faking submit)...");
    hideError();

    // replace this with real submit logic (POST / AJAX / etc.)
    // for demo we'll show a temporary success state:
    emailInput.value = "";
    emailInput.placeholder = "Thanks — you're on the list!";
    // optional: show a confirmation for 2s
    const oldPlaceholder = emailInput.placeholder;
    setTimeout(() => {
      emailInput.placeholder = "Email Address";
    }, 2000);
  });

  // optional: live validation to hide error as user types
  emailInput.addEventListener("input", () => {
    if (emailPattern.test(emailInput.value.trim())) {
      hideError();
    }
  });

  // make sure the form's button is type="submit" so pressing it triggers submit
  const btn = form.querySelector("button, input[type='submit']");
  if (btn && btn.tagName.toLowerCase() === "button") {
    const type = btn.getAttribute("type");
    if (!type || type.toLowerCase() !== "submit") {
      btn.setAttribute("type", "submit");
    }
  }

  console.log("Validation script loaded and ready.");
});
