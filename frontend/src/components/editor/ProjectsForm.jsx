import { useState } from 'react';
import { addProject, deleteProject, updateProject } from '../../services/projectService';
import Field from '../Field';
import ImageUpload from '../ImageUpload';
import ItemList from './ItemList';

const EMPTY = { title: '', description: '', technologies: '', github_link: '', demo_link: '', image: '' };

export default function ProjectsForm({ portfolioId, projects, onChange }) {
  const [form, setForm] = useState(null); // null = the list is shown, object = the form is shown

  return (
    <ItemList
      title="Projects"
      text="Two or three finished projects say more than ten small ones."
      itemName="project"
      items={projects}
      onChange={onChange}
      emptyItem={EMPTY}
      form={form}
      setForm={setForm}
      onAdd={(values) => addProject(portfolioId, values)}
      onUpdate={updateProject}
      onDelete={deleteProject}
      renderItem={(item) => <><strong>{item.title}</strong><span>{item.technologies || 'No technologies added'}</span></>}
      renderFields={(field) => (
        <>
          <ImageUpload wide label="Screenshot" value={form.image} onChange={(image) => setForm((old) => ({ ...old, image }))} />
          <div className="form-grid">
            <div className="full"><Field label="Project title" maxLength={150} {...field('title')} /></div>
            <div className="full">
              <Field label="Description" multiline rows={4} maxLength={2000} hint="What does it do, and who is it for?" {...field('description')} />
            </div>
            <div className="full">
              <Field label="Technologies" optional placeholder="React, PHP, MySQL" maxLength={255} hint="Separate with commas." {...field('technologies')} />
            </div>
            <Field label="GitHub link" optional placeholder="github.com/username/project" maxLength={255} {...field('github_link')} />
            <Field label="Live demo link" optional placeholder="myproject.com" maxLength={255} {...field('demo_link')} />
          </div>
        </>
      )}
    />
  );
}
