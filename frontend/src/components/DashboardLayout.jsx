import { Link, NavLink } from 'react-router-dom';
import { FolderOpen, House, LayoutTemplate, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../services/api';
import { initials } from '../templates/shared';
import Logo from './Logo';

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();
  const showToast = useToast();

  async function handleLogout() {
    try {
      await logout();
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    }
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <Logo to="/dashboard" />
        <nav>
          <NavLink to="/dashboard"><FolderOpen size={19} /> <span>Portfolios</span></NavLink>
          <NavLink to="/templates"><LayoutTemplate size={19} /> <span>Templates</span></NavLink>
          <Link to="/"><House size={19} /> <span>Home page</span></Link>
        </nav>
        <div className="account">
          <span className="avatar">{initials(user.name)}</span>
          <div><strong>{user.name}</strong><small>{user.email}</small></div>
          <button type="button" className="icon-button" onClick={handleLogout} title="Log out" aria-label="Log out"><LogOut size={19} /></button>
        </div>
      </aside>
      <main>{children}</main>
    </div>
  );
}
