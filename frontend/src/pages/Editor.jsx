import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Eye, FolderGit2, GraduationCap, LayoutTemplate, MonitorPlay, Palette, Save, Text, User, Wrench } from 'lucide-react';
import Button from '../components/Button';
import ConfirmModal from '../components/ConfirmModal';
import DeviceSwitch, { DEVICES } from '../components/DeviceSwitch';
import Loader from '../components/Loader';
import PortfolioFrame from '../components/PortfolioFrame';
import AboutForm from '../components/editor/AboutForm';
import EducationForm from '../components/editor/EducationForm';
import PersonalForm from '../components/editor/PersonalForm';
import ProjectsForm from '../components/editor/ProjectsForm';
import SkillsForm from '../components/editor/SkillsForm';
import TemplateForm from '../components/editor/TemplateForm';
import ThemeForm from '../components/editor/ThemeForm';
import { useToast } from '../context/ToastContext';
import { getErrorMessage, getFieldErrors } from '../services/api';
import { getPortfolio, updatePortfolio } from '../services/portfolioService';
import { downloadPortfolio } from '../utils/exportPortfolio';

const TABS = [
  { id: 'personal', label: 'Personal information', icon: User },
  { id: 'about', label: 'About me', icon: Text },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'template', label: 'Template', icon: LayoutTemplate },
  { id: 'theme', label: 'Theme color', icon: Palette },
  { id: 'preview', label: 'Live preview', icon: MonitorPlay },
];

// These columns are saved with the Save button.
// Skills, education and projects are saved separately, as soon as they change.
const SAVED_FIELDS = ['title', 'full_name', 'professional_title', 'bio', 'profile_image', 'email', 'phone',
  'location', 'github', 'linkedin', 'website', 'template', 'theme_color'];

const pickFields = (portfolio) => Object.fromEntries(SAVED_FIELDS.map((name) => [name, portfolio[name] ?? '']));

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const [portfolio, setPortfolio] = useState(null);
  const [saved, setSaved] = useState(null); // the values that are in MySQL right now
  const [loadError, setLoadError] = useState('');
  const [errors, setErrors] = useState({});
  const [tab, setTab] = useState('personal');
  const [device, setDevice] = useState('desktop');
  const [busy, setBusy] = useState(''); // 'save', 'download' or ''
  const [leaveTo, setLeaveTo] = useState('');

  useEffect(() => {
    getPortfolio(id)
      .then((data) => { setPortfolio(data); setSaved(pickFields(data)); })
      .catch((error) => setLoadError(getErrorMessage(error)));
  }, [id]);

  const hasChanges = Boolean(portfolio) && SAVED_FIELDS.some((name) => (portfolio[name] ?? '') !== saved[name]);

  // The browser asks before closing the tab when there are unsaved changes.
  useEffect(() => {
    if (!hasChanges) return undefined;
    const warn = (event) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [hasChanges]);

  function change(values) {
    setPortfolio((old) => ({ ...old, ...values }));
    setErrors((old) => Object.fromEntries(Object.entries(old).filter(([name]) => !(name in values))));
  }

  // Returns true when everything is saved.
  async function save() {
    if (!hasChanges) return true;
    const sent = pickFields(portfolio);
    try {
      const result = pickFields(await updatePortfolio({ id: portfolio.id, ...sent }));
      setSaved(result);
      setErrors({});
      // PHP may clean a value (it adds https:// to links). Use the clean value
      // unless the user typed something new while we were saving.
      setPortfolio((old) => {
        const next = { ...old };
        for (const name of SAVED_FIELDS) if ((old[name] ?? '') === sent[name]) next[name] = result[name];
        return next;
      });
      return true;
    } catch (error) {
      const fields = getFieldErrors(error);
      setErrors(fields);
      if (fields.bio) setTab('about');
      else if (Object.keys(fields).some((name) => name !== 'title')) setTab('personal');
      showToast(fields.title ?? getErrorMessage(error), 'error');
      return false;
    }
  }

  async function handleSave() {
    setBusy('save');
    if (await save()) showToast('Portfolio saved.');
    setBusy('');
  }

  // Preview and dashboard load from MySQL, so save before opening them.
  async function handleLeave(event, path) {
    event.preventDefault();
    if (await save()) navigate(path);
    else setLeaveTo(path);
  }

  async function handleDownload() {
    setBusy('download');
    try {
      if (await save()) {
        await downloadPortfolio(portfolio.id);
        showToast('Portfolio downloaded.');
      }
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    }
    setBusy('');
  }

  if (loadError) {
    return <div className="notice full-page"><p>{loadError}</p><Link className="button secondary" to="/dashboard">Back to dashboard</Link></div>;
  }
  if (!portfolio) return <Loader text="Opening the editor" />;

  // All forms stay on the page and only the active one is visible,
  // so half-written text is not lost when the user changes tabs.
  const formProps = { portfolio, errors, onChange: change };
  const panels = {
    personal: <PersonalForm {...formProps} />,
    about: <AboutForm {...formProps} />,
    skills: <SkillsForm portfolioId={portfolio.id} skills={portfolio.skills} onChange={(skills) => change({ skills })} />,
    education: <EducationForm portfolioId={portfolio.id} education={portfolio.education} onChange={(education) => change({ education })} />,
    projects: <ProjectsForm portfolioId={portfolio.id} projects={portfolio.projects} onChange={(projects) => change({ projects })} />,
    template: <TemplateForm {...formProps} />,
    theme: <ThemeForm {...formProps} />,
  };
  const previewPath = `/portfolio/${portfolio.id}/preview`;

  return (
    <div className="editor">
      <header className="editor-bar">
        <Link className="icon-button" to="/dashboard" onClick={(event) => handleLeave(event, '/dashboard')} aria-label="Back to dashboard" title="Back to dashboard"><ArrowLeft size={20} /></Link>
        <input className={errors.title ? 'invalid' : ''} aria-label="Portfolio name" value={portfolio.title} maxLength={100} onChange={(event) => change({ title: event.target.value })} />
        <span className="save-state" role="status">{hasChanges ? 'Unsaved changes' : 'All changes saved'}</span>
        <Link className="button secondary" to={previewPath} onClick={(event) => handleLeave(event, previewPath)} aria-label="Preview"><Eye size={18} /> <span>Preview</span></Link>
        <Button variant="secondary" loading={busy === 'download'} onClick={handleDownload} aria-label="Download portfolio"><Download size={18} /> <span>Download portfolio</span></Button>
        <Button loading={busy === 'save'} disabled={!hasChanges} onClick={handleSave}><Save size={18} /> Save</Button>
      </header>

      <div className={`editor-body ${tab === 'preview' ? 'preview-only' : ''}`}>
        <nav className="editor-tabs" aria-label="Editor sections">
          {TABS.map(({ id: tabId, label, icon: Icon }) => (
            <button key={tabId} type="button" aria-current={tab === tabId ? 'true' : undefined} onClick={() => setTab(tabId)}>
              <Icon size={18} /> {label}
              {Array.isArray(portfolio[tabId]) && <small>{portfolio[tabId].length}</small>}
            </button>
          ))}
        </nav>
        <main className="editor-panel">
          {Object.entries(panels).map(([name, panel]) => <section key={name} hidden={tab !== name}>{panel}</section>)}
        </main>
        <section className="editor-preview" aria-label="Live preview">
          <DeviceSwitch value={device} onChange={setDevice} />
          <PortfolioFrame portfolio={portfolio} viewWidth={DEVICES.find((item) => item.id === device).width} />
        </section>
      </div>

      {leaveTo && (
        <ConfirmModal title="Leave without saving?" text="Your latest changes could not be saved. If you leave now, they are lost."
          confirmLabel="Leave" onConfirm={() => navigate(leaveTo)} onClose={() => setLeaveTo('')} />
      )}
    </div>
  );
}
