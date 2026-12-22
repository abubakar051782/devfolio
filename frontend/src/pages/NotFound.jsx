import { Link } from 'react-router-dom';
import Logo from '../components/Logo';

export default function NotFound() {
  return (
    <div className="notice full-page">
      <Logo />
      <h1>Page not found</h1>
      <p>The address may be wrong, or the page was removed.</p>
      <Link className="button primary" to="/">Go to the home page</Link>
    </div>
  );
}
