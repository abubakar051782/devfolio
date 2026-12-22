import { useState } from 'react';
import Button from '../components/Button';
import CreatePortfolioModal from '../components/CreatePortfolioModal';
import DashboardLayout from '../components/DashboardLayout';
import PortfolioFrame from '../components/PortfolioFrame';
import { TEMPLATES } from '../templates';
import { samplePortfolio } from '../templates/sample';

export default function Templates() {
  const [chosen, setChosen] = useState(null);

  return (
    <DashboardLayout>
      <div className="page-head">
        <div>
          <h1>Templates</h1>
          <p>Shown with example content. You can switch at any time in the editor.</p>
        </div>
      </div>
      <div className="template-rows">
        {TEMPLATES.map((template) => (
          <article key={template.id}>
            <div className="template-screen">
              <PortfolioFrame portfolio={{ ...samplePortfolio, template: template.id, theme_color: template.color }} />
            </div>
            <div>
              <h2>{template.name}</h2>
              <p>{template.description}</p>
              <Button onClick={() => setChosen(template.id)}>Use {template.name}</Button>
            </div>
          </article>
        ))}
      </div>
      {chosen && <CreatePortfolioModal startTemplate={chosen} onClose={() => setChosen(null)} />}
    </DashboardLayout>
  );
}
