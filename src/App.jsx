import { useEffect, useState } from 'react'
import logo from './assets/chamberlogo-128.webp'
import heroImage from './assets/lee-county-hero.webp'
import './App.css'

const VOTING_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSdI24zO-Eftnfx2gzk0JnTacFxnYB_iuYtMzvdn_aIKPmTfbQ/viewform?usp=header'

const Icon = ({ name, size = 20 }) => {
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    close: <path d="M18 6 6 18M6 6l12 12"/>,
    document: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
    phone: <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></>,
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

const governanceDocuments = [
  {
    label: 'Governing document',
    title: 'Chamber Bylaws v0.5',
    copy: 'Review the proposed bylaws members are being asked to adopt.',
    action: 'Review the bylaws',
    url: 'https://docs.google.com/document/d/1LtujszNFWFGjamJ0vdjSHfjCRmF_yYA2TSj5BZ0LLAY/view',
  },
  {
    label: 'Election guide',
    title: 'Meet Your Chamber Leaders',
    copy: 'Read the candidate profiles before selecting the inaugural board.',
    action: 'Meet the candidates',
    url: 'https://docs.google.com/document/d/12F0zCuDiRh7nnDY_wtXKklmsATHjLzTXid8j4aiiT5w/view',
  },
  {
    label: 'Meeting record',
    title: 'Dec. 15, 2026 Meeting Minutes (Draft)',
    copy: 'Read the draft record from the Chamber’s December 15 meeting.',
    action: 'View draft minutes',
    url: 'https://docs.google.com/document/d/1bqr5Tucalz_AEFxiPVrB3qtYVlVyQ76b-1eACJIOi-I/edit?usp=sharing',
  },
]

const candidates = [
  ['Brandi Parsons', 'Healthy Families SWVA'],
  ['Dylan Smith', 'Smith Digitals LLC'],
  ['Heather Hitchler', 'Unicorn Techs / Organizer'],
  ['Jesse Hoskins', 'Good Ole Boys Processing LLC'],
  ['Joshua Blevins', 'vets4vets26'],
  ['Emily Rouse Ellicott', 'HEICO Corporation / Blue Ridge Contracting'],
  ['Jessica Moore', 'Lee County Historical & Genealogical Society'],
]

const keyDates = [
  {
    month: 'Dec',
    day: '18',
    year: '2026',
    label: 'Voting closes',
    dateTime: '2026-12-18T17:00:00-05:00',
    title: 'Friday, December 18 at 5:00 PM ET',
    copy: 'Electronic ballots are due. The final tally will be shared Friday evening.',
  },
  {
    month: 'Jan',
    day: '01',
    year: '2027',
    label: 'Board takes office',
    dateTime: '2027-01-01',
    title: 'Friday, January 1, 2027',
    copy: 'The elected seven-member Board of Directors officially takes office.',
  },
  {
    month: 'Jan',
    day: '19',
    year: '2027',
    label: 'Virtual networking',
    dateTime: '2027-01-19T18:00:00-05:00',
    title: 'Tuesday, January 19 at 6:00 PM ET',
    copy: 'Join the inaugural Lee–Wise Virtual Networking session.',
  },
]

function ExternalNote() {
  return <span className="sr-only"> (opens in a new tab)</span>
}

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? ' footer-brand' : ''}`} href="#vote">
      <span className="brand-mark"><img src={logo} alt="" width="128" height="128" decoding="async" loading={footer ? 'lazy' : 'eager'} /></span>
      <span className="brand-copy"><b>Wilderness Road</b><small>Chamber of Commerce</small></span>
      <span className="sr-only"> home</span>
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <aside className="status-bar" aria-label="Voting deadline">
        <span className="status-dot" aria-hidden="true" />
        <strong>Voting closes</strong>
        <a href={VOTING_URL} target="_blank" rel="noopener noreferrer">
          <time dateTime="2026-12-18T17:00:00-05:00">Friday, Dec. 18 at 5:00 PM ET</time><ExternalNote />
        </a>
      </aside>

      <header className="site-header">
        <Brand />

        <button className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}>
          <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
        </button>

        <nav id="primary-navigation" className={menuOpen ? 'primary-nav open' : 'primary-nav'} aria-label="Primary navigation">
          <a href="#vote" onClick={closeMenu}>Vote</a>
          <a href="#governance" onClick={closeMenu}>Documents</a>
          <a href="#candidates" onClick={closeMenu}>Candidates</a>
          <a href="#schedule" onClick={closeMenu}>Key dates</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="button button-small" href={VOTING_URL} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>Submit your vote <ExternalNote /><Icon name="arrow" size={16} /></a>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero-section" id="vote">
          <img
            className="hero-image"
            src={heroImage}
            width="1166"
            height="871"
            fetchPriority="high"
            decoding="async"
            alt="A pink sunset over the Appalachian mountains in Lee County"
          />
          <div className="hero-overlay" />
          <div className="hero-content content-wrap">
            <p className="eyebrow light">Member vote · Open now</p>
            <h1>Online Voting Open: <em>Bylaws v0.5 &amp; Inaugural Board of Directors Election</em></h1>
            <p className="hero-intro">Electronic voting is open for all Chamber members to adopt Bylaws v0.5 and elect the initial 7-seat Board of Directors.</p>
            <div className="vote-details" aria-label="Voting details">
              <div>
                <span>Voting deadline</span>
                <strong><time dateTime="2026-12-18T17:00:00-05:00">Friday, December 18, 2026, at 5:00 PM ET</time></strong>
              </div>
              <div>
                <span>Guideline</span>
                <strong>One vote per member</strong>
              </div>
            </div>
            <div className="hero-actions">
              <a className="button button-cream" href={VOTING_URL} target="_blank" rel="noopener noreferrer">Submit Your Online Vote <ExternalNote /><Icon name="arrow" size={18} /></a>
              <a className="text-link light-link" href="#governance">Review voting materials <Icon name="arrow" size={17} /></a>
            </div>
          </div>
          <a className="hero-next" href="#governance" aria-label="Continue to governance documents"><span>Voting materials</span><span className="scroll-line" /></a>
        </section>

        <section className="governance-section section-pad" id="governance">
          <div className="content-wrap">
            <header className="section-heading split-heading">
              <div>
                <p className="eyebrow">Governance &amp; meeting records</p>
                <h2>Review the documents.<br /><em>Cast an informed vote.</em></h2>
              </div>
              <p>Members can review the proposed bylaws, learn about the willing nominees, and read the latest draft meeting record before submitting a ballot.</p>
            </header>

            <div className="document-grid">
              {governanceDocuments.map((document, index) => (
                <article className="document-card" key={document.title}>
                  <div className="document-card-top">
                    <span className="document-icon"><Icon name="document" size={23} /></span>
                    <span className="card-number">0{index + 1}</span>
                  </div>
                  <p className="micro-label">{document.label}</p>
                  <h3>{document.title}</h3>
                  <p>{document.copy}</p>
                  <a className="text-link" href={document.url} target="_blank" rel="noopener noreferrer">{document.action}<ExternalNote /><Icon name="arrow" size={17} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="candidates-section section-pad" id="candidates">
          <div className="content-wrap">
            <header className="candidates-heading">
              <div>
                <p className="eyebrow light">Board of Directors · 7 seats</p>
                <h2>Meet the willing<br /><em>nominees.</em></h2>
              </div>
              <div>
                <p>Seven Chamber members have stepped forward to serve on the inaugural Board of Directors.</p>
                <a className="text-link light-link" href={governanceDocuments[1].url} target="_blank" rel="noopener noreferrer">Read candidate profiles<ExternalNote /><Icon name="arrow" size={17} /></a>
              </div>
            </header>

            <ol className="candidate-grid">
              {candidates.map(([name, organization], index) => (
                <li className="candidate-card" key={name}>
                  <span className="candidate-number">0{index + 1}</span>
                  <div>
                    <h3>{name}</h3>
                    <p>{organization}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="schedule-section section-pad" id="schedule">
          <div className="content-wrap">
            <header className="section-heading schedule-heading">
              <p className="eyebrow">Key schedule &amp; upcoming events</p>
              <h2>Three dates to keep<br /><em>on your calendar.</em></h2>
            </header>

            <div className="schedule-grid">
              {keyDates.map((item) => (
                <article className="schedule-card" key={item.label}>
                  <div className="date-block" aria-hidden="true">
                    <span>{item.month}</span>
                    <strong>{item.day}</strong>
                    <small>{item.year}</small>
                  </div>
                  <div className="schedule-copy">
                    <p className="micro-label">{item.label}</p>
                    <h3><time dateTime={item.dateTime}>{item.title}</time></h3>
                    <p>{item.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="content-wrap contact-grid">
            <div className="contact-intro">
              <p className="eyebrow light">Questions or voting assistance</p>
              <h2>Need a hand?<br /><em>Get in touch.</em></h2>
              <p>Contact the Chamber if you have a question about the documents, nominees, or online voting process.</p>
              <a className="button button-cream" href={VOTING_URL} target="_blank" rel="noopener noreferrer">Submit Your Online Vote <ExternalNote /><Icon name="arrow" size={18} /></a>
            </div>
            <div className="contact-options">
              <article>
                <span className="contact-icon"><Icon name="phone" size={26} /></span>
                <div>
                  <p className="micro-label">Phone / Text</p>
                  <a href="tel:+12762078326">(276) 207-8326</a>
                  <a className="contact-sub-link" href="sms:+12762078326">Send a text message</a>
                </div>
              </article>
              <article>
                <span className="contact-icon"><Icon name="mail" size={26} /></span>
                <div>
                  <p className="micro-label">Email</p>
                  <a href="mailto:heather@theunicorntechs.com">heather@theunicorntechs.com</a>
                  <span className="contact-sub-link">Chamber assistance</span>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-wrap footer-main">
          <Brand footer />
          <p>Connecting businesses. Strengthening community. Building what comes next.</p>
          <nav aria-label="Footer navigation">
            <a href="#vote">Vote</a>
            <a href="#governance">Documents</a>
            <a href="#candidates">Candidates</a>
            <a href="#schedule">Key dates</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div className="content-wrap footer-bottom">
          <span>© 2026 Wilderness Road Chamber of Commerce</span>
          <span>Serving Lee County, Virginia</span>
        </div>
      </footer>
    </div>
  )
}

export default App
