import { Monitor, Smartphone, Tablet } from 'lucide-react';

export const DEVICES = [
  { id: 'desktop', label: 'Desktop', width: 1280, icon: Monitor },
  { id: 'tablet', label: 'Tablet', width: 768, icon: Tablet },
  { id: 'mobile', label: 'Mobile', width: 390, icon: Smartphone },
];

export default function DeviceSwitch({ value, onChange }) {
  return (
    <div className="switch" role="group" aria-label="Preview size">
      {DEVICES.map(({ id, label, icon: Icon }) => (
        <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)} title={label}>
          <Icon size={17} /> <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
