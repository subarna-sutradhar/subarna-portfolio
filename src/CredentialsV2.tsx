import { BrainCircuit, Database, GitBranch, Layers3, Sparkles } from 'lucide-react'

const skillGroups = [
  { label: 'Applied AI & Generative AI', icon: BrainCircuit, tone: 'blue', skills: ['LLM API integration', 'Prompt engineering', 'RAG', 'Embeddings', 'Semantic search', 'LangChain'], note: 'Applied through enterprise AI work and the personal Scribe experiment.' },
  { label: 'Software engineering', icon: Layers3, tone: 'steel', skills: ['Python', 'SQL', 'FastAPI', 'Flask', 'Streamlit'], note: 'Building practical interfaces and maintainable workflow implementations.' },
  { label: 'Data platforms', icon: Database, tone: 'mint', skills: ['Snowflake', 'PostgreSQL', 'MySQL'], note: 'Working with structured data systems and product-facing views.' },
  { label: 'Data engineering & analytics', icon: Sparkles, tone: 'peach', skills: ['dbt', 'Dagster', 'Pandas', 'NumPy', 'scikit-learn'], note: 'Transformations, orchestration, validation and analytical workflows.' },
  { label: 'Developer tooling', icon: GitBranch, tone: 'learning', skills: ['Git', 'GitHub', 'GitLab', 'Docker', 'CI/CD'], note: 'Version control and delivery tools, with Docker and CI/CD kept as learning-stage experience.' },
]

function Journey() {
  return <section className="journey section-wrap" id="experience" aria-labelledby="journey-title">
    <div className="section-heading"><div><p className="section-kicker">03 / Professional journey</p><h2 id="journey-title">A path from<br /><em>curiosity to craft.</em></h2></div><p className="section-note">Experience across applied AI, enterprise software, data workflows and the foundations that support them.</p></div>
    <div className="journey-list">
      <article className="journey-item journey-current"><div className="journey-marker"><span /></div><div className="journey-meta"><span>Nov 2025 — Present</span><strong>Tata Consultancy Services</strong></div><div className="journey-content"><h3>Assistant System Engineer</h3><p>Applied AI, enterprise software, data integration and workflow modernisation across four enterprise projects.</p><div className="journey-projects"><span>AI-powered Jira analytics</span><span>ESG &amp; CSRD automation</span><span>Supply-chain modernisation</span><span>Software asset management</span></div></div></article>
      <article className="journey-item"><div className="journey-marker"><span /></div><div className="journey-meta"><span>2023</span><strong>Glosity</strong></div><div className="journey-content"><h3>Data Science Intern</h3><p>Developed a scoring system, collaborated on recommendation models, and supported data preprocessing and documentation.</p></div></article>
      <article className="journey-item"><div className="journey-marker"><span /></div><div className="journey-meta"><span>2021 — 2025</span><strong>KIIT University</strong></div><div className="journey-content"><h3>B.Tech in Computer Science and Engineering</h3><p>A technical foundation in software, data and machine learning. <strong>CGPA 8.71</strong></p></div></article>
    </div>
  </section>
}

function SkillsBento() {
  return <section className="skills-bento section-wrap" aria-labelledby="skills-title"><div className="section-heading"><div><p className="section-kicker">04 / The toolkit</p><h2 id="skills-title">Tools are useful.<br /><em>Thinking is essential.</em></h2></div><p className="section-note">A working toolkit shaped by enterprise implementation, personal experiments and continuous learning.</p></div><div className="skills-grid">{skillGroups.map(({ label, icon: Icon, tone, skills, note }, index) => <article className={`skill-card skill-card-${tone}`} key={label}><div className="skill-card-top"><span className="skill-icon"><Icon size={18} /></span><span className="skill-number">{String(index + 1).padStart(2, '0')}</span></div><h3>{label}</h3><div className="skill-tags">{skills.map(skill => <span key={skill}>{skill}</span>)}</div><p>{note}</p></article>)}</div></section>
}

function CredentialsV2() {
  return <><Journey /><SkillsBento /><section className="credentials section-wrap" id="credentials" aria-labelledby="credentials-title"><div className="section-heading"><div><p className="section-kicker">05 / Credentials</p><h2 id="credentials-title">A foundation for<br /><em>the next question.</em></h2></div><p className="section-note">Education and verified learning milestones.</p></div><div className="credential-list"><div className="credential-row"><span>2021 — 2025</span><strong>B.Tech Computer Science &amp; Engineering</strong><small>KIIT, Bhubaneswar · CGPA 8.71</small></div><div className="credential-row credential-featured"><span>06 Dec 2026</span><strong>Claude Certified Associate — Foundations</strong><small>CCAO-F</small></div><div className="credential-row"><span>2023</span><strong>Machine Learning Specialization</strong><small>Coursera</small></div><div className="credential-row"><span>2022</span><strong>Google Data Analytics Professional Certificate</strong><small>Coursera</small></div></div></section></>
}

export default CredentialsV2
