import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from './Loader';

// Sends visitors to the login page.
export function ProtectedRoute() {
  const { user, loading } = useAuth();
  const { pathname } = useLocation();
  if (loading) return <Loader />;
  return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: pathname }} />;
}

// Sends logged-in users to the dashboard, or back to the page they wanted.
export function GuestRoute() {
  const { user, loading } = useAuth();
  const { state } = useLocation();
  if (loading) return <Loader />;
  return user ? <Navigate to={state?.from ?? '/dashboard'} replace /> : <Outlet />;
}
