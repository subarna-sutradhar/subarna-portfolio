import { Download, Mail } from 'lucide-react'

export const email = 'subarna04work@gmail.com'
export const linkedin = 'https://www.linkedin.com/in/subarna-sutradhar-1b1101243'
export const github = 'https://github.com/subarna-sutradhar'

export function Resume() {
  return <a className="pill outline" href="./assets/resume.pdf" download="Subarna-Sutradhar-Resume.pdf">
    Résumé <Download />
  </a>
}

export function Socials() {
  return <div className="socials">
    <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
      <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.8-.25.8-.56v-2.16c-3.24.7-3.92-1.36-3.92-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.19 1.78 1.19 1.03 1.78 2.72 1.27 3.38.98.11-.75.41-1.26.74-1.55-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.45-2.31 1.2-3.12-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.19 1.19a11.1 11.1 0 0 1 5.82 0c2.22-1.5 3.19-1.19 3.19-1.19.64 1.6.24 2.78.12 3.08.75.81 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.3 5.73.42.36.79 1.07.79 2.16v3.15c0 .31.21.66.8.55A11.6 11.6 0 0 0 12 .7Z" />
      </svg>
    </a>
    <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2ZM6.1 4.1a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM4.45 9.35v10.5h3.3V9.35Zm5.4 0v10.5h3.3v-5.18c0-1.38.26-2.72 1.98-2.72 1.7 0 1.72 1.58 1.72 2.82v5.08h3.3v-5.74c0-2.82-.61-5.02-3.92-5.02-1.59 0-2.66.87-3.1 1.7V9.35Z"/>
      </svg>
    </a>
    <a href={'mailto:' + email} aria-label="Email Subarna"><Mail size={22} /></a>
  </div>
}
