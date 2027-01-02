import { useEffect, useState, type KeyboardEvent } from 'react'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { projects } from './data/content'

function ShippingComparison() {
  return <div className="case-visual shipping">
    <div className="case-topline">
      <span>Pricing &amp; Shipping</span><span>Sample record #0002</span>
    </div>
    <div>
      <strong>Shipping fee</strong>
      <dl className="fee-values">
        <div><dt>Original</dt><dd>15</dd></div>
        <div><dt>Migrated</dt><dd>0</dd></div>
      </dl>
    </div>
    <div className="fee-result"><span>Difference <b>−15</b></span><strong>Regression</strong></div>
  </div>
}

function RefundInvestigation() {
  const cardStyle = { minWidth: 0, flexBasis: 145 }
  return <div className="case-visual">
    <div className="case-topline">
      <span>Refund investigation</span><span className="case-status">Synthetic case EX-1042</span>
    </div>
    <div className="flow-row">
      <div className="flow-card" style={cardStyle}><strong>Order</strong><small>Pending</small></div>
      <span className="flow-arrow">→</span>
      <div className="flow-card active" style={cardStyle}><strong>Receipt</strong><small>₹15,000</small></div>
      <span className="flow-arrow">→</span>
      <div className="flow-card" style={cardStyle}><strong>Order</strong><small>Refunded</small></div>
    </div>
    <div className="reconcile-note"><span className="check-mark">✓</span>One refund verified · No duplicate payment</div>
  </div>
}

function ProjectVisual({ projectIndex }: { projectIndex: number }) {
  if (projectIndex === 0) return <div className="case-visual visual-ai"><div className="case-topline"><span>Natural-language query</span><span className="case-status">grounded in SQL</span></div><div className="query-panel"><span className="query-mark">⌁</span><span>Show themes in ServiceNow ITSM Tickets</span><ArrowUpRight size={15} /></div><div className="answer-panel"><span className="answer-label">Response shaped for a decision</span><div className="answer-bars"><i /><i /><i /><i /></div><div className="answer-legend"><span>ticket themes</span><span>effort patterns</span><span>trend review</span></div></div></div>
  if (projectIndex === 1) return <div className="case-visual visual-esg"><div className="case-topline"><span>Reporting logic</span><span className="case-status">reconciled workflow</span></div><div className="flow-row"><div className="flow-card"><strong>Business rules</strong><small>Excel logic</small></div><span className="flow-arrow">→</span><div className="flow-card active"><strong>dbt models</strong><small>shared factors</small></div><span className="flow-arrow">→</span><div className="flow-card"><strong>Snowflake</strong><small>validated output</small></div></div><div className="reconcile-note"><span className="check-mark">✓</span><span>Component reconciliation against source logic</span></div></div>
  if (projectIndex === 2) return <div className="case-visual visual-migration"><div className="case-topline"><span>Workflow modernisation</span><span className="case-status">logic preserved</span></div><div className="migration-row"><div className="code-card"><small>legacy workflow</small><strong>SAS</strong><span>transform → output</span></div><div className="migration-arrow">↔</div><div className="code-card accent-card"><small>maintainable workflow</small><strong>Python</strong><span>Pandas · NumPy · SQL</span></div></div><div className="migration-foot"><span>validate business logic</span><span>compare outputs</span><span>update PostgreSQL</span></div></div>
  if (projectIndex === 3) return <div className="case-visual visual-assets"><div className="case-topline"><span>Software asset management</span><span className="case-status">daily product view</span></div><div className="asset-flow"><div className="asset-source"><span>vCenter</span><span>RVTools</span><span>GitLab</span></div><div className="asset-route"><i /><i /><i /></div><div className="asset-core"><strong>RAW / STAGE</strong><small>Snowflake</small></div><div className="asset-route"><i /><i /><i /></div><div className="asset-output"><strong>Streamlit</strong><small>product + system views</small></div></div><div className="asset-foot"><span>Dagster daily scheduling</span><span>dbt transformations</span></div></div>
  return <div className="case-visual visual-scribe"><div className="case-topline"><span>Document assistant</span><span className="case-status">personal experiment</span></div><div className="scribe-flow"><div className="scribe-step"><span className="doc-icon">PDF</span><strong>Document</strong></div><span className="flow-arrow">→</span><div className="scribe-step"><span className="chunk-icon">•••</span><strong>Retrieve</strong><small>relevant context</small></div><span className="flow-arrow">→</span><div className="scribe-step highlight-step"><span className="answer-icon">✦</span><strong>Answer</strong><small>grounded response</small></div></div><div className="scribe-foot"><span>LangChain</span><span>Mistral</span><span>Ollama</span><span>Chainlit</span></div></div>
}

// Preserve existing numeric anchors, including Scribe's original tab ID.
const tabIds = projects.map((item, index) => item.tabId ?? 'project-tab-' + index)

export default function Work() {
  const [activeProject, setActiveProject] = useState(0)
  const project = projects[activeProject]
  const story = 'story' in project ? project.story : null

  useEffect(() => {
    function openLinkedTab() {
      const index = tabIds.indexOf(location.hash.slice(1))
      if (index < 0) return
      setActiveProject(index)
      document.getElementById(tabIds[index])?.scrollIntoView({ block: 'center' })
    }
    openLinkedTab()
    window.addEventListener('hashchange', openLinkedTab)
    return () => window.removeEventListener('hashchange', openLinkedTab)
  }, [])

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = projects.length
    const targets: Record<string, number> = {
      ArrowDown: (index + 1) % count, ArrowRight: (index + 1) % count,
      ArrowUp: (index + count - 1) % count, ArrowLeft: (index + count - 1) % count,
      Home: 0, End: count - 1,
    }
    const next = targets[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActiveProject(next)
    document.getElementById(tabIds[next])?.focus()
  }

  return <section className="work section-wrap" id="work" aria-labelledby="work-title"><div className="section-heading"><div><p className="section-kicker">02 / Selected work</p><h2 id="work-title">Work with a<br /><em>clear purpose.</em></h2></div><p className="section-note">A selection of enterprise work and personal projects. Each story shows the problem, the system around it and the contribution behind the result.</p></div>
    <div className="project-layout">
      <div className="project-list" role="tablist" aria-orientation="vertical" aria-label="Selected projects">
        {projects.map((item, index) => <button key={tabIds[index]} id={tabIds[index]}
          className={activeProject === index ? 'project-tab active' : 'project-tab'}
          onClick={() => setActiveProject(index)} onKeyDown={event => navigate(event, index)}
          role="tab" aria-selected={activeProject === index} aria-controls="active-project"
          tabIndex={activeProject === index ? 0 : -1}>
          <span>{item.number}</span><strong>{item.label}</strong><ArrowUpRight size={17} />
        </button>)}
      </div>
      <article id="active-project" role="tabpanel" tabIndex={0} aria-labelledby={tabIds[activeProject]}
        className={'project-feature ' + project.accent + (story ? ' story-feature' : '')}>
        {story?.visual === 'refund' ? <RefundInvestigation /> :
          story ? <ShippingComparison /> : <ProjectVisual key={activeProject} projectIndex={activeProject} />}
        <div className="feature-copy">
          <p className="feature-index">{project.number} / {story ? story.category + ' · ' + story.year : project.label}</p>
          <h3>{project.title}</h3>
          {story && <strong className="story-subtitle">{story.subtitle}</strong>}
          <p>{project.text}</p>
          <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          {story && <div className="story-actions">
            {story.actions.map(({ label, href }, index) => <a key={href} href={href}
              className={index === 0 ? 'button button-primary' : 'text-link'}
              target="_blank" rel="noopener noreferrer" aria-label={label + ' for ' + project.title}>
              {label}<ExternalLink size={14} />
            </a>)}
          </div>}
        </div>
        {'story' in project ? <div className="case-study-details story-details">
          <div><span>{project.story.questionTitle}</span>
            <p>{project.story.question}</p><p>{project.story.explanation}</p>
          </div>
          <div><span>{project.story.exampleTitle}</span><p>{project.story.example}</p></div>
        </div> : <div className="case-study-details" aria-label={`${project.label} case study details`}><div><span>Problem</span><p>{project.problem}</p></div><div><span>Contribution</span><p>{project.contribution}</p></div><div><span>Approach</span><p>{project.approach}</p></div><div><span>Outcome</span><p>{project.outcome}</p></div></div>}
      </article>
    </div>
  </section>
}
