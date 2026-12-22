// Template 1: Minimal - white page, serif headings, one quiet accent color.
import { readable } from '../utils/colors';
import { degreeLine, esc, getContacts, imageTag, linkTag, page, paragraphs, projectLinks, splitList, years } from './shared';

const css = (accent) => `
:root { --accent: ${accent}; }
body { background: #fff; color: #1d1d1b; font: 17px/1.65 "Segoe UI", -apple-system, "Helvetica Neue", Arial, sans-serif; }
.wrap { max-width: 1000px; margin: 0 auto; padding: 0 32px; }
h1, h2, h3 { font-family: Georgia, "Times New Roman", serif; font-weight: 400; line-height: 1.15; text-wrap: balance; }
header { padding: 88px 0 72px; display: grid; grid-template-columns: 1fr auto; gap: 48px; align-items: center; }
h1 { font-size: clamp(40px, 7vw, 68px); letter-spacing: -.02em; }
.role { font-size: 21px; color: #5b5b57; margin-top: 14px; }
.place { color: #5b5b57; margin-top: 4px; }
.links { display: flex; flex-wrap: wrap; gap: 6px 24px; margin-top: 28px; }
a { color: var(--accent); text-underline-offset: 4px; text-decoration-thickness: 1px; }
a:hover { text-decoration-thickness: 2px; }
.photo { width: 176px; height: 176px; border-radius: 50%; object-fit: cover; }
section { display: grid; grid-template-columns: 200px minmax(0, 1fr); gap: 32px; padding: 48px 0; border-top: 1px solid #dededa; }
h2 { font-size: 24px; }
section p + p { margin-top: 14px; }
.about { font-size: 19px; max-width: 62ch; }
.skills { display: flex; flex-wrap: wrap; gap: 6px 28px; font-size: 19px; }
.item + .item { margin-top: 44px; }
.item h3 { font-size: 25px; }
.item p { margin-top: 8px; max-width: 62ch; }
.muted { color: #5b5b57; }
.item img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; margin-bottom: 20px; }
.contact { display: grid; gap: 10px; }
.contact div { display: grid; grid-template-columns: 110px minmax(0, 1fr); }
footer { border-top: 1px solid #dededa; padding: 28px 0 48px; color: #5b5b57; font-size: 15px; }
@media (max-width: 720px) {
  .wrap { padding: 0 22px; }
  header { grid-template-columns: 1fr; padding: 48px 0; gap: 28px; }
  .photo { order: -1; width: 120px; height: 120px; }
  section { grid-template-columns: 1fr; gap: 18px; padding: 36px 0; }
}`;

export default function minimal(p) {
  const contacts = getContacts(p);
  const name = p.full_name || 'Your name';

  const about = p.bio ? `<section id="about"><h2>About</h2><div class="about">${paragraphs(p.bio)}</div></section>` : '';

  const skills = p.skills.length ? `<section id="skills"><h2>Skills</h2><ul class="skills">
    ${p.skills.map((skill) => `<li>${esc(skill.skill_name)}</li>`).join('')}</ul></section>` : '';

  const projects = p.projects.length ? `<section id="projects"><h2>Projects</h2><div>
    ${p.projects.map((project) => `<article class="item">
      ${imageTag(project.image, project.title)}
      <h3>${esc(project.title)}</h3>
      ${paragraphs(project.description)}
      ${project.technologies ? `<p class="muted">${esc(splitList(project.technologies).join(', '))}</p>` : ''}
      <p class="links" style="margin-top:12px">${projectLinks(project)}</p>
    </article>`).join('')}</div></section>` : '';

  const education = p.education.length ? `<section id="education"><h2>Education</h2><div>
    ${p.education.map((item) => `<article class="item">
      <h3>${esc(degreeLine(item))}</h3>
      <p class="muted">${esc(item.institution)}, ${esc(years(item))}</p>
      ${paragraphs(item.description)}
    </article>`).join('')}</div></section>` : '';

  const contact = contacts.length ? `<section id="contact"><h2>Contact</h2><div class="contact">
    ${contacts.map((link) => `<div><span class="muted">${link.label}</span>${linkTag(link.url, link.text)}</div>`).join('')}
  </div></section>` : '';

  return page(p, css(readable(p.theme_color, '#ffffff')), `
<div class="wrap">
  <header>
    <div>
      <h1>${esc(name)}</h1>
      ${p.professional_title ? `<p class="role">${esc(p.professional_title)}</p>` : ''}
      ${p.location ? `<p class="place">${esc(p.location)}</p>` : ''}
      <div class="links">${contacts.filter((link) => link.label !== 'Phone').map((link) => linkTag(link.url, link.label)).join('')}</div>
    </div>
    ${imageTag(p.profile_image, name, 'photo')}
  </header>
  <main>${about}${projects}${skills}${education}${contact}</main>
  <footer>© ${new Date().getFullYear()} ${esc(name)}</footer>
</div>`);
}
