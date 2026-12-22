import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Button from '../components/Button';
import Field from '../components/Field';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage, getFieldErrors } from '../services/api';
import { validateLogin } from '../utils/validation';

export default function Login() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validateLogin(form);
    setErrors(found);
    setMessage('');
    if (Object.keys(found).length) return;

    setBusy(true);
    try {
      await login(form); // GuestRoute then opens the dashboard
    } catch (error) {
      setErrors(getFieldErrors(error));
      setMessage(getErrorMessage(error));
      setBusy(false);
    }
  }

  return (
    <AuthLayout title="Log in" text="Continue working on your portfolios.">
      <form onSubmit={handleSubmit} noValidate>
        {message && <p className="form-error" role="alert">{message}</p>}
        <Field label="Email" name="email" type="email" autoComplete="email" value={form.email} error={errors.email} onChange={handleChange} />
        <Field label="Password" name="password" type="password" autoComplete="current-password" value={form.password} error={errors.password} onChange={handleChange} />
        <Button type="submit" loading={busy}>Log in</Button>
      </form>
      <p className="auth-switch">New to DevFolio? <Link to="/register">Create an account</Link></p>
    </AuthLayout>
  );
}
