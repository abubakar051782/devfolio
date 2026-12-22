import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Pencil } from 'lucide-react';
import Button from '../components/Button';
import DeviceSwitch, { DEVICES } from '../components/DeviceSwitch';
import Loader from '../components/Loader';
import PortfolioFrame from '../components/PortfolioFrame';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../services/api';
import { getPortfolio } from '../services/portfolioService';
import { downloadPortfolio } from '../utils/exportPortfolio';

// Shows the saved portfolio, loaded from MySQL.
export default function Preview() {
  const { id } = useParams();
  const showToast = useToast();
  const [portfolio, setPortfolio] = useState(null);
  const [error, setError] = useState('');
  const [device, setDevice] = useState('desktop');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getPortfolio(id).then(setPortfolio).catch((requestError) => setError(getErrorMessage(requestError)));
  }, [id]);

  async function handleDownload() {
    setBusy(true);
    try {
      await downloadPortfolio(id);
      showToast('Portfolio downloaded.');
    } catch (requestError) {
      showToast(getErrorMessage(requestError), 'error');
    }
    setBusy(false);
  }

  if (error) {
    return <div className="notice full-page"><p>{error}</p><Link className="button secondary" to="/dashboard">Back to dashboard</Link></div>;
  }
  if (!portfolio) return <Loader text="Loading preview" />;

  return (
    <div className="preview-page">
      <header className="editor-bar">
        <Link className="icon-button" to="/dashboard" aria-label="Back to dashboard" title="Back to dashboard"><ArrowLeft size={20} /></Link>
        <strong>{portfolio.title}</strong>
        <DeviceSwitch value={device} onChange={setDevice} />
        <Link className="button secondary" to={`/portfolio/${id}/edit`}><Pencil size={17} /> Edit</Link>
        <Button loading={busy} onClick={handleDownload} aria-label="Download portfolio"><Download size={18} /> <span>Download portfolio</span></Button>
      </header>
      {/* On desktop the page uses the full window width, without scaling. */}
      <PortfolioFrame portfolio={portfolio} viewWidth={device === 'desktop' ? Math.max(1280, window.innerWidth) : DEVICES.find((item) => item.id === device).width} />
    </div>
  );
}
