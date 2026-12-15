import { useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'

const links = [
  ['About', '#about'],
  ['Expertise', '#expertise'],
  ['Services', '#services'],
  ['Journey', '#journey'],
  ['Opportunities', '#opportunities'],
]

export default function Navigation({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="nav-wrap container">
        <a className="brand" href="#home" aria-label="Fikiru Consultancy home" onClick={() => setOpen(false)}>
          <span className="brand-mark">FT<span>.</span></span>
          <span className="brand-name">FIKIRU <small>CONSULTANCY</small></span>
        </a>
        <nav className={`nav-links${open ? ' is-open' : ''}`} id="main-navigation" aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="mobile-contact" href="#contact" onClick={() => setOpen(false)}>Let's connect <ArrowUpRight size={15} /></a>
        </nav>
        <div className="nav-actions">
          <button className="icon-button theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <a className="nav-cta" href="#contact">Let's connect <ArrowUpRight size={15} /></a>
          <button className="icon-button menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  )
}
