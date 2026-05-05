(() => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[\d\s+\-()]{10,}$/;

  const setFieldError = (field, message) => {
    const control = field.querySelector("input, select, textarea");
    const errorBox = field.querySelector(".error");
    if (!control || !errorBox) return;
    field.classList.add("error-state");
    control.setAttribute("aria-invalid", "true");
    errorBox.textContent = message;
  };

  const clearFieldError = (field) => {
    const control = field.querySelector("input, select, textarea");
    const errorBox = field.querySelector(".error");
    if (!control || !errorBox) return;
    field.classList.remove("error-state");
    control.removeAttribute("aria-invalid");
    errorBox.textContent = "";
  };

  const setupDateField = (dateInput) => {
    if (!dateInput) return;
    const today = new Date();
    const iso = today.toISOString().slice(0, 10);
    dateInput.min = iso;
  };

  const appointmentForm = document.getElementById("appointment-form");
  const appointmentStatus = document.getElementById("appointment-status");
  const dateInput = document.getElementById("date");
  setupDateField(dateInput);

  appointmentForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = appointmentForm.querySelectorAll(".field");
    fields.forEach(clearFieldError);
    appointmentStatus.textContent = "";
    appointmentStatus.className = "form-status";

    const nameField = appointmentForm.querySelector("#name")?.closest(".field");
    const phoneField = appointmentForm.querySelector("#phone")?.closest(".field");
    const emailField = appointmentForm.querySelector("#email")?.closest(".field");
    const dateField = appointmentForm.querySelector("#date")?.closest(".field");
    const timeField = appointmentForm.querySelector("#time")?.closest(".field");
    const serviceField = appointmentForm.querySelector("#service")?.closest(".field");

    const name = appointmentForm.name.value.trim();
    const phone = appointmentForm.phone.value.trim();
    const email = appointmentForm.email.value.trim();
    const dateValue = appointmentForm.date.value;
    const timeValue = appointmentForm.time.value;
    const service = appointmentForm.service.value;

    let valid = true;

    if (!name) {
      if (nameField) setFieldError(nameField, "Please enter your full name.");
      valid = false;
    }

    if (!phonePattern.test(phone)) {
      if (phoneField) {
        setFieldError(phoneField, "Enter a valid phone number with at least 10 digits.");
      }
      valid = false;
    }

    if (!emailPattern.test(email)) {
      if (emailField) setFieldError(emailField, "Enter a valid email address.");
      valid = false;
    }

    if (!dateValue) {
      if (dateField) setFieldError(dateField, "Select a date for your visit.");
      valid = false;
    } else if (dateInput && dateValue < dateInput.min) {
      if (dateField) setFieldError(dateField, "Appointments must be on or after today.");
      valid = false;
    }

    if (!timeValue) {
      if (timeField) setFieldError(timeField, "Select a time for your visit.");
      valid = false;
    }

    if (!service) {
      if (serviceField) setFieldError(serviceField, "Choose a service.");
      valid = false;
    }

    if (!valid) {
      appointmentStatus.textContent = "Please correct the highlighted fields.";
      appointmentStatus.classList.add("failure");
      return;
    }

    appointmentStatus.textContent =
      "Thank you! Your appointment request is received. We will contact you to confirm shortly.";
    appointmentStatus.classList.add("success");
    appointmentForm.reset();
    setupDateField(dateInput);
  });

  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = contactForm.querySelectorAll(".field");
    fields.forEach(clearFieldError);
    contactStatus.textContent = "";
    contactStatus.className = "form-status";

    const nameField = contactForm.querySelector("#contact-name")?.closest(".field");
    const emailField = contactForm.querySelector("#contact-email")?.closest(".field");
    const messageField = contactForm.querySelector("#contact-message")?.closest(".field");

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    let valid = true;

    if (!name) {
      if (nameField) setFieldError(nameField, "Please enter your name.");
      valid = false;
    }

    if (!emailPattern.test(email)) {
      if (emailField) setFieldError(emailField, "Enter a valid email address.");
      valid = false;
    }

    if (message.length < 10) {
      if (messageField) setFieldError(messageField, "Please enter at least 10 characters.");
      valid = false;
    }

    if (!valid) {
      contactStatus.textContent = "Please correct the highlighted fields.";
      contactStatus.classList.add("failure");
      return;
    }

    contactStatus.textContent =
      "Message sent successfully. Our team will respond within one business day.";
    contactStatus.classList.add("success");
    contactForm.reset();
  });
})();
