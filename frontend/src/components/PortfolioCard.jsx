import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Eye, Pencil, Trash2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../services/api';
import { getTemplate } from '../templates';
import { downloadPortfolio } from '../utils/exportPortfolio';
import PortfolioFrame from './PortfolioFrame';

export default function PortfolioCard({ portfolio, onDelete }) {
  const showToast = useToast();
  const [downloading, setDownloading] = useState(false);
  const date = new Date(portfolio.updated_at.replace(' ', 'T'));

  async function handleDownload() {
    setDownloading(true);
    try {
      await downloadPortfolio(portfolio.id);
      showToast('Portfolio downloaded.');
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    }
    setDownloading(false);
  }

  return (
    <article className="portfolio-card">
      <Link className="portfolio-thumb" to={`/portfolio/${portfolio.id}/edit`} aria-label={`Edit ${portfolio.title}`}>
        <PortfolioFrame thumbnail portfolio={portfolio} />
      </Link>
      <div className="portfolio-info">
        <h3>{portfolio.title}</h3>
        <p>{getTemplate(portfolio.template).name}, edited {date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
        <div className="portfolio-actions">
          <Link className="button secondary" to={`/portfolio/${portfolio.id}/edit`}><Pencil size={16} /> Edit</Link>
          <Link className="button secondary" to={`/portfolio/${portfolio.id}/preview`}><Eye size={16} /> Preview</Link>
          <button type="button" className="icon-button" onClick={handleDownload} disabled={downloading} title="Download HTML" aria-label={`Download ${portfolio.title}`}><Download size={18} /></button>
          <button type="button" className="icon-button danger" onClick={onDelete} title="Delete" aria-label={`Delete ${portfolio.title}`}><Trash2 size={18} /></button>
        </div>
      </div>
    </article>
  );
}
