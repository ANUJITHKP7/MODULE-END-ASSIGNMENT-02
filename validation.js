document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('.needs-validation');
  const successAlert = document.getElementById('successAlert');

  form.addEventListener('submit', function (event) {
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');

    // Password match validation
    if (password.value !== confirmPassword.value) {
      confirmPassword.setCustomValidity('Passwords do not match');
    } else {
      confirmPassword.setCustomValidity('');
    }

    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    } else {
      event.preventDefault(); // prevent actual reload
      successAlert.classList.remove('d-none');
      successAlert.classList.add('animate__fadeIn');
      form.reset();
      form.classList.remove('was-validated');
    }

    form.classList.add('was-validated');
  }, false);
});
