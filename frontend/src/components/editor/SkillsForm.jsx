import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { getErrorMessage } from '../../services/api';
import { addSkill, deleteSkill } from '../../services/skillService';
import { splitList } from '../../templates/shared';
import Button from '../Button';
import Field from '../Field';

const SUGGESTIONS = ['JavaScript', 'React', 'HTML', 'CSS', 'PHP', 'MySQL', 'Python', 'Java', 'C++', 'Git', 'Node.js', 'Bootstrap'];

// Skills are saved to MySQL as soon as they are added or removed.
export default function SkillsForm({ portfolioId, skills, onChange }) {
  const showToast = useToast();
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const hasSkill = (name) => skills.some((skill) => skill.skill_name.toLowerCase() === name.toLowerCase());

  async function saveSkills(names) {
    setBusy(true);
    setError('');
    const added = [];
    try {
      for (const name of names) added.push(await addSkill(portfolioId, name));
      setText('');
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
    if (added.length) onChange([...skills, ...added]);
    setBusy(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const names = splitList(text).filter((name) => !hasSkill(name));
    if (!names.length) setError(text.trim() ? 'You already added this skill.' : 'Type a skill first.');
    else saveSkills(names);
  }

  async function handleDelete(skill) {
    try {
      await deleteSkill(skill.id);
      onChange(skills.filter((item) => item.id !== skill.id));
    } catch (requestError) {
      showToast(getErrorMessage(requestError), 'error');
    }
  }

  return (
    <>
      <h2>Skills</h2>
      <p className="panel-text">Add the languages, frameworks and tools you can talk about in an interview.</p>
      <form className="inline-form" onSubmit={handleSubmit}>
        <Field label="Skill" placeholder="React, PHP, MySQL" hint="Separate several skills with commas." value={text} error={error}
          onChange={(event) => { setText(event.target.value); setError(''); }} />
        <Button type="submit" loading={busy}>Add</Button>
      </form>
      {skills.length > 0 && (
        <ul className="chips">
          {skills.map((skill) => (
            <li key={skill.id}>
              {skill.skill_name}
              <button type="button" onClick={() => handleDelete(skill)} aria-label={`Remove ${skill.skill_name}`}><X size={15} /></button>
            </li>
          ))}
        </ul>
      )}
      <p className="label">Suggestions</p>
      <div className="suggestions">
        {SUGGESTIONS.filter((name) => !hasSkill(name)).map((name) => (
          <button key={name} type="button" disabled={busy} onClick={() => saveSkills([name])}><Plus size={14} /> {name}</button>
        ))}
      </div>
    </>
  );
}
