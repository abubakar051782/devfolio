import ColorPicker from '../ColorPicker';

export default function ThemeForm({ portfolio, onChange }) {
  return (
    <>
      <h2>Theme color</h2>
      <p className="panel-text">Used for links, headings and backgrounds. DevFolio makes it slightly darker or lighter where text would be hard to read.</p>
      <ColorPicker value={portfolio.theme_color} onChange={(theme_color) => onChange({ theme_color })} />
    </>
  );
}
