// Form checks that run in the browser before the request is sent.
// PHP checks everything again, because browser checks can be skipped.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin(form) {
  const errors = {};
  if (!EMAIL.test(form.email.trim())) errors.email = 'Enter a valid email address.';
  if (!form.password) errors.password = 'Password is required.';
  return errors;
}

export function validateRegister(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Name is required.';
  if (!EMAIL.test(form.email.trim())) errors.email = 'Enter a valid email address.';
  if (form.password.length < 8) errors.password = 'Password must be at least 8 characters.';
  if (form.confirm_password !== form.password) errors.confirm_password = 'Passwords do not match.';
  return errors;
}
