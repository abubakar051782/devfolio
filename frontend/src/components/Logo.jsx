import { Link } from 'react-router-dom';

export default function Logo({ to = '/' }) {
  return (
    <Link className="logo" to={to}>
      <img src="/favicon.svg" alt="" width="30" height="30" /> DevFolio
    </Link>
  );
}
