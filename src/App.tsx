import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Menu, X, Layers3, Sparkles, MoveUpRight } from 'lucide-react'
import { projects, socialLinks } from './content'

const navItems = ['Home', 'Projects', 'About', 'Social']

function Logo() {
  return <a className="brand" href="#home" aria-label="Axeon home"><span className="brand-mark">A</span><span>AXEON</span></a>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header">
        <div className="nav-wrap">
          <Logo />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
          </nav>
          <a className="header-cta" href="#social">Connect <ArrowUpRight size={15} /></a>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        <AnimatePresence>
          {menuOpen && <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} aria-label="Mobile navigation">
            {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}<ArrowUpRight size={17} /></a>)}
          </motion.nav>}
        </AnimatePresence>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-glow" />
          <div className="hero-grid">
            <motion.div className="hero-content" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease: 'easeOut' }}>
              <div className="eyebrow"><span className="eyebrow-line" /> INDEPENDENT TECHNOLOGY STUDIO</div>
              <h1>Build<br /> <span>Beyond.</span></h1>
              <p className="hero-description">We turn ambitious ideas into meaningful digital experiences. Thoughtful technology, bold execution, and a constant drive to push further.</p>
              <div className="hero-buttons">
                <a className="button button-primary" href="#projects">Explore our work <ArrowUpRight size={17} /></a>
                <a className="button button-quiet" href="#about">Get to know us <ArrowDown size={16} /></a>
              </div>
              <div className="hero-footnote"><span className="status-dot" /> INDEPENDENT BY DESIGN. BUILT FOR WHAT'S NEXT.</div>
            </motion.div>

            <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .12 }}>
              <div className="orbit orbit-outer"><span className="orbit-point" /></div>
              <div className="orbit orbit-inner" />
              <div className="hero-emblem"><span>A</span></div>
              <div className="float-label float-label-top"><span className="label-icon"><Sparkles size={15} /></span><span><small>OUR APPROACH</small><b>Ideas into impact</b></span></div>
              <div className="float-label float-label-bottom"><span className="label-icon"><Layers3 size={15} /></span><span><small>OUR FOCUS</small><b>Technology that matters</b></span></div>
              <div className="visual-index">AX / 001</div>
            </motion.div>
          </div>
          <a href="#projects" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="projects section-shell" id="projects">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> WHAT WE'RE BUILDING</div><h2>Selected <span>projects.</span></h2></div>
            <p>Ideas don't mean much until they're brought to life. Here's what we're working on.</p>
          </div>
          <div className="project-list">
            {projects.map((project, index) => <motion.article className="project-card" key={project.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .55, delay: index * .08 }}>
              <div className="project-art">
                <div className="project-art-grid" />
                <div className="app-preview">
                  <div className="preview-top"><i /><i /><i /><span>KINETIC / COMPOSITION</span></div>
                  <div className="preview-main"><div className="preview-tools"><b /><b /><b /><b /><b /></div><div className="preview-canvas"><span>K</span></div></div>
                  <div className="preview-timeline"><i /><i /><i /></div>
                </div>
                <span className="art-caption">AX / PROJECT 001</span>
              </div>
              <div className="project-details">
                <div className="project-meta"><span>{project.category}</span><span className="project-status"><i />{project.status}</span></div>
                <h3>{project.name}<span className="project-period">®</span></h3>
                <p>{project.description}</p>
                <a className="project-link" href={project.href}>Discover the project <ArrowUpRight size={16} /></a>
              </div>
            </motion.article>)}
          </div>
          <div className="project-bottom-note"><span>MORE IS IN THE WORKS</span><span className="note-rule" /><span>STAY TUNED <ArrowUpRight size={13} /></span></div>
        </section>

        <section className="about section-shell" id="about">
          <div className="about-top">
            <div className="eyebrow"><span className="eyebrow-line" /> A LITTLE ABOUT AXEON</div>
            <h2>Curiosity drives us.<br /><span>Possibility moves us.</span></h2>
          </div>
          <div className="about-bottom">
            <div className="about-stamp"><div className="stamp-mark">A</div><span>THINK DIFFERENT.<br />BUILD BETTER.</span></div>
            <div className="about-copy">
              <p className="about-lead">Axeon is built around a simple belief: technology should open doors, not create limits.</p>
              <p>We're an independent team focused on creating software and digital experiences with purpose. We care about the details, challenge the usual way of doing things, and keep pushing until an idea becomes something real.</p>
              <div className="principles"><div><span>01</span><b>Think ambitiously</b></div><div><span>02</span><b>Build intentionally</b></div><div><span>03</span><b>Keep moving forward</b></div></div>
            </div>
          </div>
        </section>

        <section className="social section-shell" id="social">
          <div className="social-panel">
            <div className="social-orb" />
            <div className="social-copy"><div className="eyebrow"><span className="eyebrow-line" /> FIND YOUR WAY IN</div><h2>Stay in the loop.</h2><p>Follow the journey, see what we're creating, and be part of what's next.</p></div>
            <div className="social-actions">
              {socialLinks.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="social-link"><span>{link.short}</span><b>{link.label}</b><ArrowUpRight size={16} /></a>)}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main"><Logo /><span className="footer-line">Independent thinking. Forward motion.</span><a href="#home" className="back-top">BACK TO TOP <MoveUpRight size={14} /></a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} AXEON. ALL RIGHTS RESERVED.</span><span>BUILT TO MOVE THINGS FORWARD.</span></div>
      </footer>
    </>
  )
}

export default App
