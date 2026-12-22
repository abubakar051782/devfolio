import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Button from '../components/Button';
import Field from '../components/Field';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage, getFieldErrors } from '../services/api';
import { validateRegister } from '../utils/validation';

export default function Register() {
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm_password: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  // Creates the props every text field needs.
  const field = (name) => ({
    name,
    value: form[name],
    error: errors[name],
    onChange: (event) => setForm({ ...form, [name]: event.target.value }),
  });

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validateRegister(form);
    setErrors(found);
    setMessage('');
    if (Object.keys(found).length) return;

    setBusy(true);
    try {
      await register(form); // GuestRoute then opens the dashboard
    } catch (error) {
      setErrors(getFieldErrors(error));
      setMessage(getErrorMessage(error));
      setBusy(false);
    }
  }

  return (
    <AuthLayout title="Create your account" text="Then add your details and pick a template.">
      <form onSubmit={handleSubmit} noValidate>
        {message && <p className="form-error" role="alert">{message}</p>}
        <Field label="Name" autoComplete="name" maxLength={100} {...field('name')} />
        <Field label="Email" type="email" autoComplete="email" maxLength={150} {...field('email')} />
        <Field label="Password" type="password" autoComplete="new-password" hint="At least 8 characters." maxLength={72} {...field('password')} />
        <Field label="Confirm password" type="password" autoComplete="new-password" maxLength={72} {...field('confirm_password')} />
        <Button type="submit" loading={busy}>Create account</Button>
      </form>
      <p className="auth-switch">Already registered? <Link to="/login">Log in</Link></p>
    </AuthLayout>
  );
}
