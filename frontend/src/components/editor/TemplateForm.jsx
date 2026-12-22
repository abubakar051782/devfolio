import TemplatePicker from '../TemplatePicker';

export default function TemplateForm({ portfolio, onChange }) {
  return (
    <>
      <h2>Template</h2>
      <p className="panel-text">Each one is shown with your own content and color. Switching never deletes anything.</p>
      <TemplatePicker keepColor portfolio={portfolio} value={portfolio.template} onChange={(template) => onChange({ template })} />
    </>
  );
}
