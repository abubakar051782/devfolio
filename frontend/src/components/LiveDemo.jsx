import { useState } from 'react';
import { TEMPLATES } from '../templates';
import { samplePortfolio } from '../templates/sample';
import ColorPicker from './ColorPicker';
import Field from './Field';
import PortfolioFrame from './PortfolioFrame';

// The small editor in the hero. It uses the same templates as the real editor.
export default function LiveDemo() {
  const [portfolio, setPortfolio] = useState(samplePortfolio);
  const change = (values) => setPortfolio({ ...portfolio, ...values });

  return (
    <div className="demo">
      <div className="demo-screen"><PortfolioFrame portfolio={portfolio} viewWidth={1100} /></div>
      <div className="demo-controls">
        <Field label="Type your name" value={portfolio.full_name} maxLength={40}
          onChange={(event) => change({ full_name: event.target.value })} />
        <div className="switch" role="group" aria-label="Template">
          {TEMPLATES.map((template) => (
            <button key={template.id} type="button" aria-pressed={portfolio.template === template.id}
              onClick={() => change({ template: template.id, theme_color: template.color })}>
              {template.name.replace('Developer ', '')}
            </button>
          ))}
        </div>
        <ColorPicker value={portfolio.theme_color} onChange={(theme_color) => change({ theme_color })} custom={false} />
      </div>
    </div>
  );
}
