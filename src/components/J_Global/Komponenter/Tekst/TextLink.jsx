// React-udgave af TextLink.astro – til .jsx-filer, som ikke kan bruge .astro.
// Samme props og samme styling (TextLink.css).
import './TextLink.css'

export default function TextLink({ href, color = 'light', srText, children }) {
  return (
    <a href={href} className={`text-link textlink textlink--${color}`}>
      {children}
      {srText && <span className="visually-hidden"> {srText}</span>}
    </a>
  )
}
