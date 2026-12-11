import { navigation } from '../../data/studio.js'
import BrandMark from '../ui/BrandMark.jsx'
import Wordmark from '../ui/Wordmark.jsx'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div className="footer-identity"><BrandMark kind="monogram" size={26} /><Wordmark /></div>
          <nav aria-label="Footer">
            {[...navigation, { label: 'Contact', href: '#contact' }].map(({ label, href }) => (
              <a className="text-link" key={href} href={href}>{label}</a>
            ))}
          </nav>
          <a className="back-top text-link" href="#top">Back to top <BrandMark kind="arrow" size={15} className="link-direction" /></a>
        </div>
        <div className="footer-legal">
          <span>© {year} FORM &amp; FRAME®</span>
          <span>Independent design concept by Ansh Verma.</span>
        </div>
      </div>
    </footer>
  )
}
