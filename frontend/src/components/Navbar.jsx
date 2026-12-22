import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';

export default function Navbar() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container">
        <Logo />
        <button type="button" className="icon-button menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={open ? 'open' : ''} onClick={close}>
          <Link to="/#home">Home</Link>
          <Link to="/#features">Features</Link>
          <Link to="/#templates">Templates</Link>
          <Link to="/#about">About</Link>
          <div>
            {user ? (
              <Link className="button primary" to="/dashboard">Open dashboard</Link>
            ) : (
              <>
                <Link className="button secondary" to="/login">Log in</Link>
                <Link className="button primary" to="/register">Get started</Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
