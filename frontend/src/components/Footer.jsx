import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div>
          <Logo />
          <p>Developer portfolios, generated from your own details.</p>
        </div>
        <nav aria-label="Footer">
          <Link to="/#features">Features</Link>
          <Link to="/#templates">Templates</Link>
          <Link to="/#how">How it works</Link>
          <Link to="/#about">About</Link>
          <Link to="/login">Log in</Link>
          <Link to="/register">Create account</Link>
        </nav>
        <small>© {new Date().getFullYear()} DevFolio. A Full Stack Web Development course project.</small>
      </div>
    </footer>
  );
}
