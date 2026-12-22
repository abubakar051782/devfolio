import { samplePortfolio } from '../templates/sample';
import Logo from './Logo';
import PortfolioFrame from './PortfolioFrame';

// Form on the left, example portfolio on the right. Used by Login and Register.
export default function AuthLayout({ title, text, children }) {
  return (
    <div className="auth">
      <main>
        <Logo />
        <div className="auth-form">
          <h1>{title}</h1>
          <p>{text}</p>
          {children}
        </div>
      </main>
      <aside aria-hidden="true">
        <div className="auth-screen"><PortfolioFrame thumbnail portfolio={samplePortfolio} viewWidth={1100} /></div>
      </aside>
    </div>
  );
}
