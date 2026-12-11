import { principles } from '../../data/studio.js'
import BrandMark from '../ui/BrandMark.jsx'

export default function Principles() {
  return (
    <section className="principles section-space dark-section" aria-labelledby="principles-title">
      <div className="shell grid-system principles-grid">
        <div className="principles-heading" data-reveal>
          <p className="eyebrow section-index">05 / Why Form &amp; Frame</p>
          <h2 className="display" id="principles-title">Small by design.<br />Intentional by nature.</h2>
        </div>
        <div className="frame-study" aria-hidden="true" data-image-reveal>
          <div className="frame-grid" />
          <div className="frame frame-outer" />
          <div className="frame frame-middle" />
          <div className="frame frame-inner" />
          <div className="frame-center"><BrandMark kind="monogram" strokeWidth={0.85} data-symbol-reveal="draw" /></div>
        </div>
        <ul className="principle-list" data-reveal>
          {principles.map((principle) => <li key={principle}>{principle}</li>)}
        </ul>
      </div>
    </section>
  )
}
