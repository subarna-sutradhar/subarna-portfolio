import { useEffect, useState } from 'react'
import { ArrowUpRight, ChartNoAxesCombined, FileText, Layers, Leaf, Workflow } from 'lucide-react'
import CaseStudy, { ProjectLinks } from './components/CaseStudy'
import { projects, type Project } from './data/content'
import './work.css'

const filters = ['All', 'Personal', 'Enterprise'] as const
type Filter = typeof filters[number]
const icons = { itsm: ChartNoAxesCombined, esg: Leaf, 'supply-chain': Workflow, assets: Layers, scribe: FileText }

function linkedProject() {
  return projects.find(project => location.hash === '#project/' + project.slug ||
    (project.legacy && location.hash === '#project-tab-' + project.legacy))
}

function Featured({ project, open }: { project: Project, open: () => void }) {
  const { showcase, title, slug, context, summary } = project
  if (!showcase) return null
  return <article className="featured">
    <button className="project-button" onClick={open} aria-haspopup="dialog">
      <span className={'cover ' + slug}>
        <img loading="lazy" src={showcase.image} alt="" width={1440} height={900} />
      </span>
      <span className="feature-heading">
        <span className="mono">{context}</span>
        <span className="feature-title">{title}</span>
        <span className="sr-only">case study</span><span className="open-icon"><ArrowUpRight /></span>
      </span>
    </button>
    <p>{summary}</p>
    <ProjectLinks project={project} />
  </article>
}

export default function Work() {
  const [filter, setFilter] = useState<Filter>('All')
  const [project, setProject] = useState(linkedProject)
  const visible = projects.filter(item => filter === 'All' || item.type === filter)
  const featured = visible.filter(item => item.showcase)
  const rows = visible.filter(item => !item.showcase)
  const scope = project && !visible.includes(project) ? projects : visible

  useEffect(() => {
    function sync() {
      const linked = linkedProject()
      setProject(linked)
      if (linked) setFilter(current => current === linked.type ? current : 'All')
    }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  function open(item: Project) {
    history.pushState({ fromPortfolio: true }, '', '#project/' + item.slug)
    setProject(item)
  }

  function close() {
    if (history.state?.fromPortfolio) {
      history.back()
    } else {
      history.replaceState(null, '', '#work')
      setProject(undefined)
      document.getElementById('work')?.scrollIntoView({ behavior: 'instant' })
    }
  }

  function navigate(step: number) {
    if (!project) return
    const next = scope[(scope.indexOf(project) + step + scope.length) % scope.length]
    history.replaceState(history.state, '', '#project/' + next.slug)
    setProject(next)
  }

  return <section id="work" className="section wrap work" aria-labelledby="work-title">
    <div className="work-heading">
      <h2 id="work-title">Selected work<sup className="mono" aria-live="polite">0{visible.length}</sup></h2>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map(option => <button key={option} aria-pressed={filter === option}
          onClick={() => setFilter(option)}>{option}</button>)}
      </div>
    </div>
    <div key={filter} className="results">
      {featured.length > 0 && <div className="featured-grid">
        {featured.map(item => <Featured key={item.slug} project={item} open={() => open(item)} />)}
      </div>}
      <div className="project-rows">
        {rows.map(item => {
          const Icon = icons[item.slug as keyof typeof icons]
          return <button className="project-row" key={item.slug} onClick={() => open(item)}
            aria-haspopup="dialog">
            <span className={'thumb ' + item.slug}><Icon size={25} strokeWidth={1.65} /></span>
            <span className="row-title">{item.title}</span>
            <span className="row-tags">{item.tags.slice(0, 3).join('  ·  ')}</span>
            <span className="mono">{item.type}</span>
            <span className="sr-only">case study</span><ArrowUpRight className="row-arrow" />
          </button>
        })}
      </div>
    </div>
    {project && <CaseStudy project={project} position={scope.indexOf(project)} total={scope.length}
      close={close} navigate={navigate} />}
  </section>
}
