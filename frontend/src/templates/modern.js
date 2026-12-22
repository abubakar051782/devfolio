// Template 2: Modern - big gradient hero, project cards with covers.
import { mix, readable, shiftHue, textOn } from '../utils/colors';
import { degreeLine, esc, getContacts, imageTag, initials, linkTag, page, paragraphs, projectLinks, splitList, years } from './shared';

const css = (c) => `
:root { --accent: ${c.accent}; --second: ${c.second}; --on: ${c.on}; --link: ${c.link}; --tint: ${c.tint}; --ink: #17151c; --muted: #5d5966; }
body { background: #fff; color: var(--ink); font: 17px/1.6 "Segoe UI Variable Text", "Segoe UI", -apple-system, "Helvetica Neue", Arial, sans-serif; }
.wrap { max-width: 1160px; margin: 0 auto; padding: 0 32px; }
h1, h2, h3 { font-family: "Segoe UI Variable Display", "Segoe UI", -apple-system, "Helvetica Neue", Arial, sans-serif; font-weight: 700; line-height: 1.08; letter-spacing: -.025em; text-wrap: balance; }
.hero { background: linear-gradient(115deg, var(--accent), var(--second)); color: var(--on); }
nav { display: flex; justify-content: space-between; gap: 24px; padding: 26px 0; font-weight: 600; }
nav div { display: flex; flex-wrap: wrap; gap: 6px 26px; }
nav a { text-decoration: none; }
nav a:hover { text-decoration: underline; text-underline-offset: 5px; }
.intro { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 56px; align-items: end; padding-top: 72px; }
.intro > div { padding-bottom: 88px; }
h1 { font-size: clamp(44px, 7.4vw, 84px); }
.role { font-size: clamp(20px, 2.4vw, 26px); margin-top: 18px; }
.buttons { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 34px; }
.button { display: inline-block; padding: 13px 24px; border-radius: 999px; font-weight: 600; text-decoration: none; border: 2px solid var(--on); transition: transform .2s; }
.button:hover { transform: translateY(-2px); }
.button.solid { background: var(--on); color: ${c.onOn}; }
.photo { width: 340px; height: 400px; object-fit: cover; border-radius: 170px 170px 0 0; }
section { padding: 84px 0 0; }
h2 { font-size: clamp(30px, 4vw, 44px); margin-bottom: 30px; }
.about { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 64px; }
.about p { font-size: 19px; }
.about p + p { margin-top: 14px; }
.chips { display: flex; flex-wrap: wrap; gap: 10px; }
.chips li { background: var(--tint); padding: 9px 18px; border-radius: 999px; font-weight: 600; }
.cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px; }
.cards article:first-child:nth-last-child(odd) { grid-column: 1 / -1; }
.card { border-radius: 24px; overflow: hidden; background: var(--tint); display: flex; flex-direction: column; transition: transform .25s; }
.card:hover { transform: translateY(-4px); }
.cover { width: 100%; height: 250px; object-fit: cover; }
.blank { display: grid; place-items: center; background: linear-gradient(115deg, var(--second), var(--accent)); color: var(--on); font-size: 76px; font-weight: 700; letter-spacing: -.04em; }
.body { padding: 26px 28px 30px; display: flex; flex-direction: column; flex: 1; }
.body h3 { font-size: 25px; margin-bottom: 10px; }
.tech { color: var(--muted); font-size: 15px; font-weight: 600; margin: 14px 0 18px; }
.more { display: flex; flex-wrap: wrap; gap: 22px; margin-top: auto; }
.more a { font-weight: 700; color: var(--link); text-underline-offset: 5px; }
.line { border-left: 3px solid var(--accent); padding: 0 0 36px 30px; position: relative; }
.line:last-child { padding-bottom: 4px; }
.line::before { content: ""; position: absolute; left: -10px; top: 6px; width: 17px; height: 17px; border-radius: 50%; background: linear-gradient(115deg, var(--accent), var(--second)); }
.line h3 { font-size: 23px; }
.line .when { color: var(--muted); font-weight: 600; margin: 6px 0 8px; }
.line p { max-width: 68ch; }
.contact { margin-top: 96px; padding: 72px 0 40px; background: linear-gradient(115deg, var(--accent), var(--second)); color: var(--on); }
.contact ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 24px; }
.contact li span { display: block; font-size: 15px; }
.contact li a { font-weight: 700; font-size: 18px; text-underline-offset: 5px; }
.contact footer { margin-top: 56px; font-size: 15px; }
@media (max-width: 800px) {
  .wrap { padding: 0 20px; }
  nav > span { display: none; }
  .intro { grid-template-columns: 1fr; gap: 0; padding-top: 32px; }
  .intro > div { padding-bottom: 44px; }
  .photo { width: 240px; height: 280px; margin: 0 auto; }
  .about, .cards { grid-template-columns: minmax(0, 1fr); gap: 32px; }
  section { padding-top: 60px; }
  .cover { height: 200px; }
}`;

export default function modern(p) {
  const contacts = getContacts(p);
  const name = p.full_name || 'Your name';
  const on = textOn(p.theme_color);
  const colors = {
    accent: readable(p.theme_color, on),
    second: readable(shiftHue(p.theme_color, -42), on),
    on,
    onOn: textOn(on),
    link: readable(p.theme_color, mix(p.theme_color, '#ffffff', 0.91)),
    tint: mix(p.theme_color, '#ffffff', 0.91),
  };

  const navItems = [
    ['about', 'About', p.bio], ['projects', 'Projects', p.projects.length],
    ['education', 'Education', p.education.length], ['contact', 'Contact', contacts.length],
  ].filter((item) => item[2]);

  const skills = p.skills.length ? `<div id="skills"><h2>Skills</h2><ul class="chips">
    ${p.skills.map((skill) => `<li>${esc(skill.skill_name)}</li>`).join('')}</ul></div>` : '';

  const about = p.bio || skills ? `<section class="about" id="about">
    ${p.bio ? `<div><h2>About me</h2>${paragraphs(p.bio)}</div>` : ''}${skills}</section>` : '';

  const projects = p.projects.length ? `<section id="projects"><h2>Projects</h2><div class="cards">
    ${p.projects.map((project) => `<article class="card">
      ${imageTag(project.image, project.title, 'cover') || `<div class="cover blank" aria-hidden="true">${esc(initials(project.title))}</div>`}
      <div class="body">
        <h3>${esc(project.title)}</h3>
        ${paragraphs(project.description)}
        <p class="tech">${splitList(project.technologies).map(esc).join(' · ')}</p>
        <div class="more">${projectLinks(project)}</div>
      </div>
    </article>`).join('')}</div></section>` : '';

  const education = p.education.length ? `<section id="education"><h2>Education</h2>
    ${p.education.map((item) => `<article class="line">
      <h3>${esc(degreeLine(item))}</h3>
      <p class="when">${esc(item.institution)}, ${esc(years(item))}</p>
      ${paragraphs(item.description)}
    </article>`).join('')}</section>` : '';

  return page(p, css(colors), `
<header class="hero"><div class="wrap">
  <nav><span>${esc(name)}</span><div>${navItems.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</div></nav>
  <div class="intro">
    <div>
      <h1>${esc(name)}</h1>
      <p class="role">${esc([p.professional_title, p.location].filter(Boolean).join(', '))}</p>
      <div class="buttons">
        ${p.projects.length ? '<a class="button solid" href="#projects">See my projects</a>' : ''}
        ${p.email ? linkTag(`mailto:${p.email}`, 'Email me', 'button') : ''}
      </div>
    </div>
    ${imageTag(p.profile_image, name, 'photo')}
  </div>
</div></header>
<main class="wrap">${about}${projects}${education}</main>
<div class="contact" id="contact"><div class="wrap">
  ${contacts.length ? `<h2>Get in touch</h2><ul>${contacts.map((link) => `<li><span>${link.label}</span>${linkTag(link.url, link.text)}</li>`).join('')}</ul>` : ''}
  <footer>© ${new Date().getFullYear()} ${esc(name)}</footer>
</div></div>`);
}
