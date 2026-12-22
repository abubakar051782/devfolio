import { useCallback, useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import Button from '../components/Button';
import ConfirmModal from '../components/ConfirmModal';
import CreatePortfolioModal from '../components/CreatePortfolioModal';
import DashboardLayout from '../components/DashboardLayout';
import Loader from '../components/Loader';
import PortfolioCard from '../components/PortfolioCard';
import PortfolioFrame from '../components/PortfolioFrame';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../services/api';
import { deletePortfolio, getPortfolios } from '../services/portfolioService';
import { samplePortfolio } from '../templates/sample';

export default function Dashboard() {
  const { user } = useAuth();
  const showToast = useToast();
  const [portfolios, setPortfolios] = useState(null); // null = still loading
  const [error, setError] = useState('');
  const [creating, setCreating] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const load = useCallback(() => {
    setError('');
    getPortfolios().then(setPortfolios).catch((requestError) => setError(getErrorMessage(requestError)));
  }, []);

  useEffect(load, [load]);

  async function handleDelete() {
    try {
      await deletePortfolio(toDelete.id);
      setPortfolios(portfolios.filter((portfolio) => portfolio.id !== toDelete.id));
      showToast('Portfolio deleted.');
    } catch (requestError) {
      showToast(getErrorMessage(requestError), 'error');
    }
    setToDelete(null);
  }

  let content;
  if (error) {
    content = <div className="notice"><p>{error}</p><Button variant="secondary" onClick={load}>Try again</Button></div>;
  } else if (!portfolios) {
    content = <Loader text="Loading your portfolios" />;
  } else if (portfolios.length === 0) {
    content = (
      <div className="empty">
        <div>
          <h2>You have no portfolios yet</h2>
          <p>Name your first one, choose a template, and start adding your projects.</p>
          <Button onClick={() => setCreating(true)}><Plus size={19} /> Create new portfolio</Button>
        </div>
        <div className="empty-screen"><PortfolioFrame thumbnail portfolio={samplePortfolio} viewWidth={1000} /></div>
      </div>
    );
  } else {
    content = (
      <div className="portfolio-grid">
        {portfolios.map((portfolio) => (
          <PortfolioCard key={portfolio.id} portfolio={portfolio} onDelete={() => setToDelete(portfolio)} />
        ))}
      </div>
    );
  }

  return (
    <DashboardLayout>
      <div className="page-head">
        <div>
          <h1>Welcome, {user.name.split(' ')[0]}</h1>
          <p>{portfolios?.length ? `You have ${portfolios.length} ${portfolios.length === 1 ? 'portfolio' : 'portfolios'}.` : 'Your portfolios will appear here.'}</p>
        </div>
        {portfolios?.length > 0 && <Button onClick={() => setCreating(true)}><Plus size={19} /> Create new portfolio</Button>}
      </div>
      {content}
      {creating && <CreatePortfolioModal onClose={() => setCreating(false)} />}
      {toDelete && (
        <ConfirmModal title={`Delete “${toDelete.title}”?`} text="Its projects, skills, education and images are deleted too. This cannot be undone."
          confirmLabel="Delete portfolio" onConfirm={handleDelete} onClose={() => setToDelete(null)} />
      )}
    </DashboardLayout>
  );
}
