import { ArrowUp, ArrowUpRight, Award, Braces, Database, GitBranch, GraduationCap, Network } from 'lucide-react'
import { Monogram } from './components/Header'
import { email, linkedin, Resume, Socials } from './components/Links'
import CopyButton from './components/CopyButton'
import './profile.css'

const jobs = [
  {
    company: 'Tata Consultancy Services',
    role: 'Assistant System Engineer',
    dates: 'Nov 2025 — Present',
    location: 'Kolkata',
    detail: 'I build tools for analysing ServiceNow tickets and work on sustainability reporting, supply-chain migration and software asset management. I translate business rules into code and check the results with the people who use them.',
  },
  {
    company: 'Glosity',
    role: 'Data Science Intern',
    dates: '2023',
    location: 'Bhubaneswar',
    detail: 'I developed a scoring system, worked with the team on recommendation models and helped prepare datasets and document the process.',
  },
]

const skills = [
  { icon: Braces, name: 'Software', tools: 'Python, SQL, FastAPI, Flask, Streamlit, Pandas, NumPy and scikit-learn.' },
  { icon: Network, name: 'Applied AI', tools: 'LLM APIs and prompt engineering. Personal projects with LangChain, RAG, embeddings and semantic search.' },
  { icon: Database, name: 'Data systems', tools: 'Snowflake, PostgreSQL, MySQL, dbt and Dagster.' },
  { icon: GitBranch, name: 'Developer tools', tools: 'Git, GitHub and GitLab. Learning Docker and CI/CD through personal projects.' },
]

const credentials = [
  { name: 'Claude Certified Associate — Foundations', source: 'CCAO-F', date: '06 Dec 2026' },
  { name: 'B.Tech in Computer Science and Engineering', source: 'KIIT, Bhubaneswar · CGPA 8.71', date: '2021 — 2025', degree: true },
  { name: 'Machine Learning Specialization', source: 'Coursera', date: '2023' },
  { name: 'Google Data Analytics Professional Certificate', source: 'Coursera', date: '2022' },
]

function Experience() {
  return <section className="section wrap split" id="experience" aria-labelledby="experience-title">
    <div className="experience-heading" data-reveal>
      <h2 id="experience-title">Experience</h2>
      <Resume />
    </div>
    <div className="timeline">
      {jobs.map(({ company, role, dates, location, detail }) => <article key={company} data-reveal>
        <p className="mono">{dates} · {location}</p>
        <h3>{company}</h3>
        <p className="position">{role}</p>
        <p className="details">{detail}</p>
      </article>)}
    </div>
  </section>
}

function About() {
  return <section className="section wrap" id="about" aria-labelledby="about-title">
    <div className="split">
      <h2 id="about-title" data-reveal>About me</h2>
      <div className="bio" id="approach" data-reveal>
        <p>I’m Subarna, a software engineer in Kolkata working on applied AI and enterprise solutions.</p>
        <p className="details">I like questions that start with a discrepancy. Why did a shipping fee disappear after a migration? Did a refund go through when the confirmation timed out?</p>
        <p className="details">I start by tracing the data and talking through the rules. Then I build a way to check the result, whether that’s a SQL query, a regression test or a replay someone can inspect.</p>
      </div>
    </div>
    <div className="toolkit" id="skills" data-reveal>
      <h3 className="mono">Skills &amp; tools</h3>
      <div className="skill-grid">
        {skills.map(({ icon: Icon, name, tools }) => <article key={name}>
          <Icon size={25} strokeWidth={1.6} />
          <h4>{name}</h4>
          <p>{tools}</p>
        </article>)}
      </div>
    </div>
  </section>
}

function Credentials() {
  return <section className="section wrap split" id="credentials" aria-labelledby="credentials-title">
    <h2 id="credentials-title" data-reveal>Credentials</h2>
    <ul className="qualifications" data-reveal>
      {credentials.map(({ name, source, date, degree }) => <li key={name}>
        {degree ? <GraduationCap /> : <Award />}
        <div><h3>{name}</h3><p>{source}</p></div>
        <span className="mono">{date}</span>
      </li>)}
    </ul>
  </section>
}

// A static family of Bézier curves echoes the interactive sculpture.
function Lines() {
  return <svg className="lines" viewBox="0 0 800 540" aria-hidden="true" fill="none" stroke="currentColor">
    {Array.from({ length: 70 }, (_, i) =>
      <path key={i} d={`M${55 + i * 2} 600 C${510 - i * 8} ${260 - i * 6} ${680 + i * 6} ${650 - i * 13} 880 ${-20 + i * 6}`} />
    )}
  </svg>
}

function Contact() {
  return <section id="contact" aria-labelledby="contact-title">
    <div className="contact-content">
      <Lines />
      <div className="wrap" data-reveal>
        <h2 id="contact-title">Let’s talk.</h2>
        <p>Have a project or role in mind? I’d love to hear about it.</p>
        <div className="contact-links">
          <a href={'mailto:' + email}>{email} <ArrowUpRight /></a>
          <CopyButton value={email} label="Copy email address" />
        </div>
        <a className="linkedin" href={linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn <ArrowUpRight size={17} /></a>
      </div>
    </div>
    <footer className="wrap">
      <Monogram />
      <p>© {new Date().getFullYear()} Subarna Sutradhar</p>
      <Socials />
      <a href="#top" className="icon-button" aria-label="Back to top"><ArrowUp /></a>
    </footer>
  </section>
}

export default function Profile() {
  return <>
    <Experience />
    <About />
    <Credentials />
    <Contact />
  </>
}
