import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, CodeXml, X } from 'lucide-react'
import type { Project } from '../data/content'
import CopyButton from './CopyButton'

export function ProjectLinks({ project }: { project: Project }) {
  const { showcase } = project
  if (!showcase) return null
  return <div className="project-links">
    <a href={showcase.demo} target="_blank" rel="noopener noreferrer" aria-label={showcase.action + ' for ' + project.title}>
      {showcase.action} <ArrowUpRight size={17} />
    </a>
    <a href={showcase.source} target="_blank" rel="noopener noreferrer" aria-label={'View ' + project.title + ' on GitHub'}>
      <CodeXml size={17} /> GitHub
    </a>
  </div>
}

const refundSteps = [
  ['ready', 'A ₹15,000 refund times out. Retrying it could pay the customer twice.'],
  ['active', 'Three workers check the ledger, the order and the refund policy in parallel.'],
  ['resolved', 'The receipt confirms payment. Only the order needs correcting, and a final check verifies the change.'],
]

function Incident() {
  const [step, setStep] = useState(0)
  const [state, description] = refundSteps[step]
  return <figure className="incident">
    <img src={'./assets/exceptionos' + (state === 'active' ? '' : '-' + state) + '.png'}
      alt={'ExceptionOS refund investigation, ' + state} width={1440} height={900} />
    <figcaption>
      <span className="mono">Synthetic case · EX-1042</span>
      <div className="steps" role="group" aria-label="Refund investigation stage">
        {['Timeout', 'Evidence', 'Recovery'].map((label, i) =>
          <button key={label} aria-pressed={i === step} onClick={() => setStep(i)}>{label}</button>)}
      </div>
      <p aria-live="polite">{description}</p>
    </figcaption>
  </figure>
}

type CaseStudyProps = {
  project: Project
  position: number
  total: number
  close: () => void
  navigate: (step: number) => void
}

export default function CaseStudy({ project, position, total, close, navigate }: CaseStudyProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { title, slug, type, context, summary, tags, showcase } = project

  useLayoutEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  useLayoutEffect(() => {
    const el = dialog.current!
    el.scrollTop = 0
    if (!el.contains(document.activeElement)) el.querySelector('h2')?.focus({ preventScroll: true })
  }, [project])

  return <dialog ref={dialog} aria-labelledby="study-title"
    onCancel={event => { event.preventDefault(); close() }}
    onClick={event => { if (event.target === event.currentTarget) close() }}
    onKeyDown={event => {
      if (event.target instanceof HTMLInputElement || event.altKey || event.metaKey) return
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault()
        navigate(event.key === 'ArrowRight' ? 1 : -1)
      }
    }}>
    <div className="study-toolbar">
      <button aria-label="Previous project" className="icon-button" onClick={() => navigate(-1)}><ArrowLeft /></button>
      <button aria-label="Next project" className="icon-button" onClick={() => navigate(1)}><ArrowRight /></button>
      <span className="mono">0{position + 1} / 0{total}</span>
      <CopyButton key={slug} label="Copy project link" value={location.href.split('#')[0] + '#project/' + slug} link />
      <button aria-label="Close project" className="icon-button" onClick={close}><X /></button>
    </div>
    <article key={slug} className="study">
      <p className="mono">{type} · {context}</p>
      <h2 id="study-title" tabIndex={-1} aria-live="polite">{title}</h2>
      <p className="lede">{summary}</p>
      <ProjectLinks project={project} />
      {slug === 'exceptionos' ? <Incident /> : showcase &&
        <figure><img src={showcase.image} alt={showcase.alt} width={1440} height={900} />
          <figcaption className="mono">Synthetic pricing and shipping data</figcaption></figure>}
      <div className="tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      {[
        ['The problem', project.problem], ['My contribution', project.contribution],
        ['How it works', project.approach], ['Outcome', project.result],
      ].map(([heading, copy]) => <div className="study-row" key={heading}><h3>{heading}</h3><p>{copy}</p></div>)}
      <button className="pill outline" onClick={() => navigate(1)}>Next project <ArrowRight /></button>
    </article>
  </dialog>
}
