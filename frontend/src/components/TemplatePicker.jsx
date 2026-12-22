import { Check } from 'lucide-react';
import { TEMPLATES } from '../templates';
import PortfolioFrame from './PortfolioFrame';

// Three template thumbnails that work like radio buttons.
export default function TemplatePicker({ portfolio, value, onChange, keepColor = false }) {
  return (
    <div className="template-picker" role="radiogroup" aria-label="Template">
      {TEMPLATES.map((template) => (
        <button key={template.id} type="button" role="radio" aria-checked={value === template.id} onClick={() => onChange(template.id)}>
          <span className="template-thumb">
            <PortfolioFrame
              thumbnail
              portfolio={{ ...portfolio, template: template.id, theme_color: keepColor ? portfolio.theme_color : template.color }}
            />
          </span>
          <strong>{template.name} {value === template.id && <Check size={17} />}</strong>
          <small>{template.description}</small>
        </button>
      ))}
    </div>
  );
}
