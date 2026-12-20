document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('contact-form');
  const statusMessage = document.getElementById('form-status');
  const messageBox = document.getElementById('message');

  messageBox.addEventListener('input', function() {
    messageBox.style.height = 'auto';
    messageBox.style.height = messageBox.scrollHeight + 'px';
  });

  form.addEventListener('submit', function(event) {
    event.preventDefault();

    const firstNameInput = document.getElementById('first-name');
    const lastNameInput = document.getElementById('last-name');
    const emailInput = document.getElementById('email');

    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const email = emailInput.value.trim();

    [firstNameInput, lastNameInput, emailInput].forEach(function(input) {
      input.removeAttribute('aria-invalid');
    });

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!firstName) {
      statusMessage.textContent = 'Please enter your first name.';
      firstNameInput.setAttribute('aria-invalid', 'true');
      firstNameInput.focus();
    } else if (!lastName) {
      statusMessage.textContent = 'Please enter your last name.';
      lastNameInput.setAttribute('aria-invalid', 'true');
      lastNameInput.focus();
    } else if (!email || !emailInput.validity.valid || !emailPattern.test(email)) {
      statusMessage.textContent = 'Please enter a valid email address (e.g. name@example.com).';
      emailInput.setAttribute('aria-invalid', 'true');
      emailInput.focus();
    } else {
      statusMessage.textContent =
        'Thank you, ' + firstName + '! Your message has been sent.';
      form.reset();
      messageBox.style.height = 'auto';
    }
  });
});
