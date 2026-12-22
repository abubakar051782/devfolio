const COLORS = [
  ['#0b7a53', 'Green'], ['#1f5fd6', 'Blue'], ['#0e7c86', 'Teal'], ['#e0483e', 'Coral'],
  ['#c2255c', 'Raspberry'], ['#7048b6', 'Violet'], ['#f2b705', 'Yellow'], ['#7ee787', 'Mint'],
];

export default function ColorPicker({ value, onChange, custom = true }) {
  return (
    <div className="color-picker">
      {COLORS.map(([color, name]) => (
        <button key={color} type="button" style={{ background: color }} aria-label={name} title={name}
          aria-pressed={value === color} onClick={() => onChange(color)} />
      ))}
      {custom && (
        <label>
          <input type="color" value={value} onChange={(event) => onChange(event.target.value)} />
          Custom <span>{value}</span>
        </label>
      )}
    </div>
  );
}
