import { useState } from 'react';
import { addEducation, deleteEducation, updateEducation } from '../../services/educationService';
import { degreeLine, years } from '../../templates/shared';
import Field from '../Field';
import ItemList from './ItemList';

const EMPTY = { institution: '', degree: '', field_of_study: '', start_year: '', end_year: '', description: '' };

export default function EducationForm({ portfolioId, education, onChange }) {
  const [form, setForm] = useState(null); // null = the list is shown, object = the form is shown

  // Newest first, the same order PHP uses.
  const sortByYear = (items) => onChange([...items].sort((a, b) => b.start_year - a.start_year || b.id - a.id));

  return (
    <ItemList
      title="Education"
      text="Add your degree first, then earlier studies or certificates."
      itemName="education"
      items={education}
      onChange={sortByYear}
      emptyItem={EMPTY}
      form={form}
      setForm={setForm}
      onAdd={(values) => addEducation(portfolioId, values)}
      onUpdate={updateEducation}
      onDelete={deleteEducation}
      renderItem={(item) => <><strong>{degreeLine(item)}</strong><span>{item.institution}, {years(item)}</span></>}
      renderFields={(field) => (
        <div className="form-grid">
          <Field label="Institution" placeholder="CECOS University" maxLength={150} {...field('institution')} />
          <Field label="Degree" placeholder="BS" maxLength={150} {...field('degree')} />
          <Field label="Field of study" optional placeholder="Computer Science" maxLength={150} {...field('field_of_study')} />
          <div className="form-grid tight">
            <Field label="Start year" inputMode="numeric" placeholder="2023" maxLength={4} {...field('start_year')} />
            <Field label="End year" inputMode="numeric" placeholder="Present" maxLength={4} {...field('end_year')} />
          </div>
          <div className="full"><Field label="Description" optional multiline rows={3} maxLength={1000} {...field('description')} /></div>
        </div>
      )}
    />
  );
}
