import { LoaderCircle } from 'lucide-react';

export default function Loader({ text = 'Loading' }) {
  return (
    <div className="loader" role="status">
      <LoaderCircle className="spin" size={22} /> {text}…
    </div>
  );
}
