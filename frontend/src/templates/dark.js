// Template 3: Developer Dark - looks like a code editor with a file sidebar.
import { mix, readable } from '../utils/colors';
import { degreeLine, esc, getContacts, imageTag, linkTag, page, paragraphs, projectLinks, splitList, years } from './shared';

const BACKGROUND = '#10141a';

const css = (accent) => `
:root { --accent: ${accent}; --soft: ${mix(accent, BACKGROUND, 0.86)}; --bg: ${BACKGROUND}; --panel: #161b23; --line: #283040; --text: #d5dbe5; --muted: #8f9bae; --string: #f0b37e; --key: #82b7ff; }
body { background: var(--bg); color: var(--text); font: 16px/1.7 "Segoe UI", -apple-system, "Helvetica Neue", Arial, sans-serif; }
.mono, h1, h2, h3, aside, pre, .tech { font-family: "Cascadia Code", Consolas, "SF Mono", Menlo, monospace; }
.layout { display: grid; grid-template-columns: 250px minmax(0, 1fr); min-height: 100vh; }
aside { background: var(--panel); border-right: 1px solid var(--line); font-size: 14px; }
aside > div { position: sticky; top: 0; padding: 28px 0; }
aside strong { display: block; padding: 0 22px 14px; font-weight: 600; color: #fff; }
aside a { display: block; padding: 7px 22px 7px 34px; color: var(--muted); text-decoration: none; }
aside a:hover, aside a:first-of-type { color: #fff; background: var(--soft); }
main { padding: 0 clamp(20px, 5vw, 72px) 56px; max-width: 1080px; }
.hero { padding: 72px 0 64px; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 40px; align-items: center; }
h1 { font-size: clamp(34px, 5vw, 56px); line-height: 1.1; letter-spacing: -.03em; color: #fff; font-weight: 700; text-wrap: balance; }
.role { color: var(--accent); font-size: 20px; margin-top: 14px; }
.photo { width: 190px; height: 190px; object-fit: cover; border-radius: 12px; border: 1px solid var(--line); }
pre { grid-column: 1 / -1; margin: 0; background: var(--panel); border: 1px solid var(--line); border-radius: 12px; padding: 22px 0; font-size: 15px; line-height: 1.8; white-space: pre-wrap; counter-reset: line; }
pre span.row { display: block; padding: 0 20px 0 62px; position: relative; counter-increment: line; }
pre span.row::before { content: counter(line); position: absolute; left: 0; width: 40px; text-align: right; color: #5a6679; }
.k { color: var(--key); } .s { color: var(--string); } .a { color: var(--accent); }
section { padding: 44px 0; border-top: 1px solid var(--line); }
h2 { font-size: 22px; color: #fff; margin-bottom: 24px; font-weight: 600; }
h2::before { content: "# "; color: var(--accent); }
section p + p { margin-top: 12px; }
.about { max-width: 70ch; font-size: 17px; }
.skills { display: flex; flex-wrap: wrap; gap: 10px; }
.skills li { border: 1px solid var(--line); background: var(--panel); border-radius: 8px; padding: 6px 14px; font-size: 15px; color: var(--accent); }
.repos { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 20px; }
.repo { background: var(--panel); border: 1px solid var(--line); border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; transition: border-color .2s; }
.repo:hover { border-color: var(--accent); }
.repo img { width: 100%; height: 190px; object-fit: cover; border-bottom: 1px solid var(--line); }
.repo > div { padding: 22px; display: flex; flex-direction: column; flex: 1; }
.repo h3 { font-size: 18px; color: #fff; margin-bottom: 8px; font-weight: 600; }
.tech { color: var(--muted); font-size: 13px; margin: 14px 0 !important; }
.more { margin-top: auto; display: flex; flex-wrap: wrap; gap: 20px; }
.more a, .contact a { color: var(--accent); text-underline-offset: 4px; }
.log { display: grid; grid-template-columns: 150px minmax(0, 1fr); gap: 20px; }
.log + .log { margin-top: 28px; }
.log h3 { font-size: 17px; color: #fff; font-weight: 600; }
.log .mono { color: var(--accent); font-size: 14px; }
.muted { color: var(--muted); }
.contact { display: grid; gap: 8px; }
.contact div { display: grid; grid-template-columns: 110px minmax(0, 1fr); }
footer { border-top: 1px solid var(--line); padding-top: 24px; color: var(--muted); font-size: 14px; }
@media (max-width: 820px) {
  .layout { grid-template-columns: minmax(0, 1fr); }
  aside { border-right: 0; border-bottom: 1px solid var(--line); position: sticky; top: 0; z-index: 1; }
  aside > div { position: static; padding: 0; display: flex; overflow-x: auto; }
  aside strong { display: none; }
  aside a { padding: 12px 16px; flex: none; }
  section { scroll-margin-top: 48px; }
  .hero { grid-template-columns: minmax(0, 1fr); padding: 40px 0; gap: 28px; }
  .photo { order: -1; width: 130px; height: 130px; }
  .log { grid-template-columns: minmax(0, 1fr); gap: 4px; }
}`;

export default function dark(p) {
  const contacts = getContacts(p);
  const name = p.full_name || 'Your name';

  const files = [
    ['top', 'developer.js', true], ['about', 'about.md', p.bio], ['projects', 'projects.git', p.projects.length],
    ['skills', 'skills.json', p.skills.length], ['education', 'education.log', p.education.length],
    ['contact', 'contact.txt', contacts.length],
  ].filter((file) => file[2]);

  // The hero shows the person as a JavaScript object.
  const property = (key, value) => `<span class="row">  <span class="k">${key}</span>: ${value},</span>`;
  const text = (value) => `<span class="s">"${esc(value)}"</span>`;
  const code = [
    '<span class="row"><span class="a">const</span> developer = {</span>',
    property('name', text(name)),
    p.professional_title && property('role', text(p.professional_title)),
    p.location && property('location', text(p.location)),
    p.skills.length && property('stack', `[${p.skills.slice(0, 5).map((skill) => text(skill.skill_name)).join(', ')}]`),
    '<span class="row">};</span>',
  ].filter(Boolean).join('');

  const about = p.bio ? `<section id="about"><h2>about</h2><div class="about">${paragraphs(p.bio)}</div></section>` : '';

  const projects = p.projects.length ? `<section id="projects"><h2>projects</h2><div class="repos">
    ${p.projects.map((project) => `<article class="repo">
      ${imageTag(project.image, project.title)}
      <div>
        <h3>${esc(project.title)}</h3>
        ${paragraphs(project.description)}
        <p class="tech">${splitList(project.technologies).map(esc).join('  /  ')}</p>
        <div class="more">${projectLinks(project)}</div>
      </div>
    </article>`).join('')}</div></section>` : '';

  const skills = p.skills.length ? `<section id="skills"><h2>skills</h2><ul class="skills mono">
    ${p.skills.map((skill) => `<li>${esc(skill.skill_name)}</li>`).join('')}</ul></section>` : '';

  const education = p.education.length ? `<section id="education"><h2>education</h2>
    ${p.education.map((item) => `<article class="log">
      <span class="mono">${esc(years(item))}</span>
      <div><h3>${esc(degreeLine(item))}</h3><p class="muted">${esc(item.institution)}</p>${paragraphs(item.description)}</div>
    </article>`).join('')}</section>` : '';

  const contact = contacts.length ? `<section id="contact"><h2>contact</h2><div class="contact">
    ${contacts.map((link) => `<div><span class="muted">${link.label}</span>${linkTag(link.url, link.text)}</div>`).join('')}
  </div></section>` : '';

  return page(p, css(readable(p.theme_color, BACKGROUND)), `
<div class="layout">
  <aside><div><strong>portfolio</strong>${files.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</div></aside>
  <main>
    <div class="hero" id="top">
      <div><h1>${esc(name)}</h1>${p.professional_title ? `<p class="role mono">${esc(p.professional_title)}</p>` : ''}</div>
      ${imageTag(p.profile_image, name, 'photo')}
      <pre>${code}</pre>
    </div>
    ${about}${projects}${skills}${education}${contact}
    <footer>© ${new Date().getFullYear()} ${esc(name)}</footer>
  </main>
</div>`);
}
