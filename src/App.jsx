import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, BriefcaseBusiness, Compass,
  Download, FileText, Github, GraduationCap, Linkedin, Mail, MessageCircle,
  MessagesSquare, MoveUpRight, Settings2, Sparkles, UsersRound,
} from 'lucide-react'
import Navigation from './components/Navigation'
import SectionHeading from './components/SectionHeading'
import { education, experience, expertise, opportunities, services, site } from './config'

const serviceIcons = {
  users: UsersRound,
  compass: Compass,
  path: MoveUpRight,
  file: FileText,
  message: MessagesSquare,
  settings: Settings2,
}

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55 },
}

function ContactLink({ href, icon: Icon, label, detail }) {
  const content = <><span className="contact-icon"><Icon size={20} /></span><span><strong>{label}</strong><small>{detail}</small></span><ArrowUpRight className="contact-arrow" size={18} /></>
  return href ? (
    <a className="contact-link" href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>{content}</a>
  ) : (
    <div className="contact-link contact-link-disabled" aria-label={`${label}: details coming soon`}>{content}</div>
  )
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('fikiru-theme') === 'dark' ? 'dark' : 'light'
    } catch {
      return 'light'
    }
  })
  const [category, setCategory] = useState('All')
  const categories = ['All', ...new Set(opportunities.map((job) => job.category))]
  const filteredJobs = category === 'All' ? opportunities : opportunities.filter((job) => job.category === category)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('fikiru-theme', theme)
    } catch {
      // The selected theme still works for the current session when storage is unavailable.
    }
  }, [theme])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation theme={theme} toggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')} />
      <main id="main">
        <section className="hero" id="home">
          <div className="hero-grid container">
            <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <p className="eyebrow hero-eyebrow"><span />ENGINEERING PERSPECTIVE. PEOPLE-FIRST THINKING.</p>
              <h1>People.<br />Potential.<br /><em>Progress.</em></h1>
              <div className="hero-intro">
                <span className="intro-line" />
                <div><p className="hero-name">Hello, I'm {site.name}.</p><p>{site.headline}</p></div>
              </div>
              <div className="hero-actions">
                <a className="button button-gold" href="#about">Explore my profile <ArrowUpRight size={17} /></a>
                <a className="text-link light-link" href="#contact">Contact me <ArrowRight size={17} /></a>
              </div>
            </motion.div>
            <motion.div className="hero-visual" initial={{ opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
              <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
              <div className="visual-cross cross-one">+</div><div className="visual-cross cross-two">+</div>
              <div className="portrait-frame">
                {site.photo ? <img src={site.photo} alt={`Professional portrait of ${site.name}`} /> : (
                  <div className="portrait-placeholder">
                    <div className="portrait-monogram">F<span>T</span></div>
                    <div className="portrait-caption"><span /> PROFESSIONAL PHOTO<br /><strong>Awaiting approval</strong></div>
                  </div>
                )}
              </div>
              <div className="visual-label"><span>01 / THE PROFILE</span><span>PEOPLE × PURPOSE</span></div>
              <div className="floating-note"><span className="note-icon"><Sparkles size={18} /></span><span>Where expertise<br /><strong>meets opportunity.</strong></span></div>
            </motion.div>
          </div>
          <div className="hero-bottom container"><a href="#about"><span className="scroll-icon"><ArrowDown size={14} /></span> SCROLL TO EXPLORE</a><span>THOUGHTFUL WORK. MEANINGFUL CONNECTIONS.</span></div>
        </section>

        <div className="specialty-strip"><div className="container strip-inner"><span>THE INTERSECTION OF</span><strong>Engineering</strong><i /> <strong>People</strong><i /> <strong>Possibility</strong><span className="strip-end">A DIFFERENT PERSPECTIVE <ArrowUpRight size={15} /></span></div></div>

        <section className="section about-section" id="about">
          <div className="container about-grid">
            <div>
              <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>An analytical mind.<br /><em>A human approach.</em></>} />
              <div className="about-accent"><span>“</span><p>Great outcomes begin with understanding people and the possibilities ahead.</p></div>
            </div>
            <motion.div className="about-copy" {...reveal}>
              <p className="lead">A multidisciplinary perspective, grounded in engineering and driven by people.</p>
              <p>I'm {site.name}, a mechanical engineer and HR professional with experience in talent acquisition and recruitment. My background brings together structured thinking and an appreciation for the people behind every opportunity.</p>
              <p>My mission is to bring clarity, care, and intention to professional connections—helping create space for people and organizations to move forward.</p>
              <div className="value-list"><span><BadgeCheck size={17} /> People first</span><span><BadgeCheck size={17} /> Thoughtful by design</span><span><BadgeCheck size={17} /> Growth minded</span></div>
              <a className="inline-link" href="#journey">Discover my journey <ArrowRight size={17} /></a>
            </motion.div>
          </div>
        </section>

        <section className="section expertise-section" id="expertise">
          <div className="container">
            <div className="section-top"><SectionHeading eyebrow="WHAT I BRING" title={<>A broader view of <em>expertise.</em></>} description="A unique combination of technical education and people-focused professional experience." /><span className="section-index">01 — EXPERTISE</span></div>
            <div className="expertise-layout">
              <motion.div className="expertise-feature" {...reveal}>
                <div className="feature-top"><span className="feature-icon"><Settings2 size={26} /></span><span>THE FOUNDATION</span></div>
                <div><p className="feature-number">01 / 02</p><h3>Built on<br /><em>understanding.</em></h3><p>Engineering discipline meets a genuine interest in people, potential, and purposeful work.</p></div>
                <div className="feature-decoration">FT<span>✳</span></div>
              </motion.div>
              <div className="expertise-list">{expertise.map((item, index) => <motion.div className="expertise-row" key={item} {...reveal} transition={{ duration: 0.45, delay: index * 0.035 }}><span className="row-number">0{index + 1}</span><h3>{item}</h3><ArrowUpRight size={19} /></motion.div>)}</div>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-top"><SectionHeading eyebrow="HOW I CAN HELP" title={<>Thoughtful support for<br /><em>what comes next.</em></>} description="Comprehensive consultancy services tailored to your career and recruitment needs." /><span className="section-index">02 — SERVICES</span></div>
            <div className="services-grid">{services.map((service, index) => {
              const Icon = serviceIcons[service.icon]
              return <motion.article className="service-card" key={service.title} {...reveal} transition={{ duration: 0.5, delay: (index % 3) * 0.07 }}>{service.image && <img src={service.image} alt={service.title} className="service-card-image" />}<div className="service-card-top"><span className="service-icon"><Icon size={23} strokeWidth={1.5} /></span><span className="service-number">0{index + 1}</span></div><h3>{service.title}</h3><p>{service.description}</p><div className="service-footer"><ArrowUpRight size={17} /></div></motion.article>
            })}</div>
            <p className="section-note">All services are confirmed offerings backed by professional expertise and dedication to your success.</p>
          </div>
        </section>

        <section className="section journey-section" id="journey">
          <div className="container">
            <div className="section-top"><SectionHeading eyebrow="THE JOURNEY SO FAR" title={<>A foundation for <em>what's next.</em></>} description="Education and experience, brought together by a commitment to continuous growth." /><span className="section-index">03 — JOURNEY</span></div>
            <div className="journey-grid">
              <div className="journey-column"><div className="column-heading"><span><GraduationCap size={21} /></span><div><small>THE FOUNDATION</small><h3>Education</h3></div></div><div className="timeline">{education.map((item) => <article className="timeline-item" key={item.degree}><span className="timeline-dot" /><p className="timeline-overline">{item.degree}</p><h4>{item.subject}</h4><p>{item.institution}</p></article>)}</div></div>
              <div className="journey-column experience-column"><div className="column-heading"><span><BriefcaseBusiness size={20} /></span><div><small>THE EXPERIENCE</small><h3>Career journey</h3></div></div><div className="timeline">{experience.map((item, index) => <details className="timeline-item experience-item" key={`${item.role}-${index}`}><summary><span className="timeline-dot" /><span className="timeline-overline">{item.dates}</span><strong>{item.role}</strong><span className="experience-employer">{item.employer}</span><span className="details-toggle">View details <span>+</span></span></summary><p className="experience-details">{item.details}</p></details>)}</div><p className="journey-note">Dates for the HR role are awaiting confirmation.</p></div>
            </div>
          </div>
        </section>

        <section className="section opportunities-section" id="opportunities">
          <div className="container">
            <div className="section-top"><SectionHeading eyebrow="LOOKING AHEAD" title={<>The right opportunity<br /><em>can change everything.</em></>} description="A space for meaningful opportunities and the people ready to pursue them." /><span className="section-index">04 — OPPORTUNITIES</span></div>
            <div className="opportunity-toolbar"><div><span className="toolbar-label">EXPLORE OPPORTUNITIES</span><h3>Find your next step.</h3></div><div className="filters" aria-label="Filter opportunities by category">{categories.map((item) => <button key={item} type="button" className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
            {filteredJobs.length ? <div className="jobs-grid">{filteredJobs.map((job, index) => <article className="job-card" key={`${job.title}-${index}`}><span className="job-category">{job.category}</span><h3>{job.title}</h3><p>{job.company} · {job.location}</p>{job.url ? <a className="inline-link" href={job.url} target="_blank" rel="noreferrer">Apply externally <ArrowUpRight size={16} /></a> : <span className="section-note">Application link to be confirmed</span>}</article>)}</div> : <div className="empty-opportunities"><span className="empty-icon"><BriefcaseBusiness size={24} /></span><div><h3>Good things take time.</h3><p>There are no published opportunities yet. Please check back when listings have been approved.</p></div><span className="empty-status"><span /> COMING SOON</span></div>}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-grid">
            <div><p className="eyebrow hero-eyebrow"><span />LET'S START A CONVERSATION</p><h2>Every connection<br />starts with <em>hello.</em></h2><p className="contact-intro">Whether it's about people, possibilities, or a fresh perspective—let's make the first move a meaningful one.</p><div className="contact-signature">Fikiru Tadesse <span>—</span> <small>ENGINEER · PEOPLE PROFESSIONAL</small></div></div>
            <div className="contact-panel"><div className="panel-heading"><span>GET IN TOUCH</span><ArrowUpRight size={19} /></div><ContactLink href={site.email ? `mailto:${site.email}` : ''} icon={Mail} label="Email" detail={site.email || 'Details coming soon'} /><ContactLink href={site.linkedIn} icon={Linkedin} label="LinkedIn" detail={site.linkedIn ? 'Connect professionally' : 'Profile link coming soon'} /><ContactLink href={site.whatsApp} icon={MessageCircle} label="WhatsApp" detail={site.whatsApp ? 'Start a conversation' : 'Contact link coming soon'} />{site.cv ? <a className="cv-link" href={site.cv} download>Download my CV <Download size={17} /></a> : <div className="cv-link cv-unavailable">CV available after approval <Download size={17} /></div>}</div>
          </div>
          <div className="contact-orb" />
        </section>
      </main>
      <footer className="footer"><div className="container footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark">FT<span>.</span></span><span className="brand-name">FIKIRU <small>CONSULTANCY</small></span></a><p>People. Potential. Progress.</p><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={15} /></a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {site.brand}. All rights reserved.</span><span>Designed &amp; Developed by <strong>{site.developer.name}</strong></span><div className="developer-links">{site.developer.linkedIn ? <a href={site.developer.linkedIn} target="_blank" rel="noreferrer" aria-label="Developer LinkedIn"><Linkedin size={16} /></a> : <span aria-label="Developer LinkedIn link pending" title="Developer LinkedIn link pending"><Linkedin size={16} /></span>}<a href={site.developer.github} target="_blank" rel="noreferrer" aria-label="Developer GitHub"><Github size={16} /></a></div></div></footer>
    </>
  )
}

export default App
