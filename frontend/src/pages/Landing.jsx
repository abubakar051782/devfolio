import { Link } from 'react-router-dom';
import { ArrowRight, Database, FileCode2, MonitorSmartphone, Palette, SquarePen, SwatchBook } from 'lucide-react';
import Footer from '../components/Footer';
import LiveDemo from '../components/LiveDemo';
import Navbar from '../components/Navbar';
import PortfolioFrame from '../components/PortfolioFrame';
import { useAuth } from '../context/AuthContext';
import { TEMPLATES } from '../templates';
import { samplePortfolio } from '../templates/sample';

const FEATURES = [
  { icon: SquarePen, title: 'Fill in forms, not code', text: 'Add your bio, skills, education and projects in a simple editor. DevFolio writes the HTML and CSS.' },
  { icon: MonitorSmartphone, title: 'See every change live', text: 'The preview updates while you type. Check it at desktop, tablet and phone size.' },
  { icon: SwatchBook, title: 'Switch templates freely', text: 'Your content stays the same when you change the design, so you can compare all three.' },
  { icon: Palette, title: 'Use your own color', text: 'Pick any theme color. Text stays readable because each shade is adjusted for contrast.' },
  { icon: Database, title: 'Come back and edit', text: 'Portfolios are saved to your account. Keep one for internships and another for freelance work.' },
  { icon: FileCode2, title: 'Own the result', text: 'Download one HTML file with your images and styles inside. Open it anywhere, host it anywhere.' },
];

const STEPS = [
  { title: 'Create an account', text: 'Your name and email are already filled in when you start a portfolio.' },
  { title: 'Add your work', text: 'Write a short bio, list your skills and describe the projects you are proud of.' },
  { title: 'Choose the look', text: 'Pick a template and a color, and check the live preview.' },
  { title: 'Download it', text: 'Save the finished website as a single HTML file.' },
];

export default function Landing() {
  const { user } = useAuth();
  const startLink = user ? '/dashboard' : '/register';

  return (
    <div className="landing" id="home">
      <Navbar />
      <main>
        <section className="hero">
          <div className="container">
            <div className="hero-text">
              <h1>Build Your Developer Portfolio in Minutes.</h1>
              <p>Enter your skills, education and projects. DevFolio turns them into a finished portfolio website that you can download and keep.</p>
              <div className="hero-buttons">
                <Link className="button primary large" to={startLink}>Create your portfolio <ArrowRight size={19} /></Link>
                <Link className="button secondary large" to="/#templates">See templates</Link>
              </div>
            </div>
            <LiveDemo />
          </div>
        </section>

        <section className="section" id="templates">
          <div className="container">
            <div className="section-head">
              <h2>Three templates, three personalities</h2>
              <p>Scroll inside each one. They are real pages made by DevFolio for an example student.</p>
            </div>
            <div className="showcase">
              {TEMPLATES.map((template) => (
                <article key={template.id}>
                  <div className="showcase-screen">
                    <PortfolioFrame viewWidth={760} portfolio={{ ...samplePortfolio, template: template.id, theme_color: template.color }} />
                  </div>
                  <h3>{template.name}</h3>
                  <p>{template.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section dark" id="features">
          <div className="container split">
            <h2>Everything between a blank page and a finished site</h2>
            <div className="features">
              {FEATURES.map(({ icon: Icon, title, text }) => (
                <article key={title}><Icon size={24} /><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="how">
          <div className="container">
            <h2>How it works</h2>
            <ol className="steps">
              {STEPS.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="section mint" id="about">
          <div className="container split">
            <h2>Made for students who would rather be coding</h2>
            <div className="about-text">
              <p>Most computer science students have good projects and no place to show them. Building a portfolio from zero takes a weekend, so it keeps getting postponed.</p>
              <p>DevFolio started as a Full Stack Web Development course project to fix that. It is built with React, PHP and MySQL, and it runs on your own computer.</p>
              <Link className="button primary large" to={startLink}>Create your portfolio <ArrowRight size={19} /></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
