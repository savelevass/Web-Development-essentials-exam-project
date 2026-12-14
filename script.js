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

    const firstName = document.getElementById('first-name').value.trim();
    const lastName = document.getElementById('last-name').value.trim();
    const emailInput = document.getElementById('email');
    const email = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!firstName || !lastName || !email) {
      statusMessage.textContent = 'Please fill in all required fields.';
    } else if (!emailInput.validity.valid || !emailPattern.test(email)) {
      statusMessage.textContent = 'Please enter a valid email address (e.g. name@example.com).';
    } else {
      statusMessage.textContent =
        'Thank you, ' + firstName + '! Your message has been sent.';
      form.reset();
      messageBox.style.height = 'auto';
    }
  });
});