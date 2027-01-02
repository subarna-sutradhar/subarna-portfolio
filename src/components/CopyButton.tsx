import { useEffect, useState } from 'react'
import { Check, Copy, Link2 } from 'lucide-react'

export default function CopyButton({ value, label, link = false }: { value: string, label: string, link?: boolean }) {
  const [status, setStatus] = useState('')
  const Icon = status === 'Copied' ? Check : link ? Link2 : Copy

  useEffect(() => {
    if (status !== 'Copied') return
    const timer = setTimeout(() => setStatus(''), 2000)
    return () => clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setStatus('Copied')
    } catch {
      setStatus('Select to copy')
    }
  }
  return <span className="copy-box" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setStatus('') }}>
    <button className="icon-button" onClick={copy} aria-label={label} title={label}>
      <Icon />
    </button>
    <span className="copy-status" role="status">{status}</span>
    {status === 'Select to copy' &&
      <input readOnly value={value} aria-label={label} onFocus={event => event.target.select()} />}
  </span>
}
