import Field from '../Field';

export default function AboutForm({ portfolio, errors, onChange }) {
  return (
    <>
      <h2>About me</h2>
      <p className="panel-text">Say what you build, what you are learning and what kind of work you want. Three to five sentences are enough.</p>
      <Field label="Bio" optional multiline rows={12} maxLength={3000} value={portfolio.bio ?? ''} error={errors.bio}
        hint={`${(portfolio.bio ?? '').length} of 3000 characters. Press Enter to start a new paragraph.`}
        onChange={(event) => onChange({ bio: event.target.value })} />
    </>
  );
}
