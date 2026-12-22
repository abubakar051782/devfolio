import Field from '../Field';
import ImageUpload from '../ImageUpload';

export default function PersonalForm({ portfolio, errors, onChange }) {
  // Creates the props every text field needs.
  const field = (name) => ({
    name,
    value: portfolio[name],
    error: errors[name],
    onChange: (event) => onChange({ [name]: event.target.value }),
  });

  return (
    <>
      <h2>Personal information</h2>
      <p className="panel-text">Your name is required. Anything you leave empty stays off the page.</p>
      <ImageUpload label="Profile picture" value={portfolio.profile_image} onChange={(profile_image) => onChange({ profile_image })} />
      <div className="form-grid">
        <Field label="Full name" maxLength={100} {...field('full_name')} />
        <Field label="Professional title" optional placeholder="Full stack developer" maxLength={150} {...field('professional_title')} />
        <Field label="Email" optional type="email" maxLength={150} {...field('email')} />
        <Field label="Phone" optional type="tel" maxLength={30} {...field('phone')} />
        <Field label="Location" optional placeholder="Peshawar, Pakistan" maxLength={100} {...field('location')} />
        <Field label="Website" optional placeholder="yoursite.com" maxLength={255} {...field('website')} />
        <Field label="GitHub" optional placeholder="github.com/username" maxLength={255} {...field('github')} />
        <Field label="LinkedIn" optional placeholder="linkedin.com/in/username" maxLength={255} {...field('linkedin')} />
      </div>
    </>
  );
}
