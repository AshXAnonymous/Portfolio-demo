import { ArrowDown } from 'lucide-react'
import { projects } from '../../data/studio.js'
import { movePointer, resetPointer } from '../../utils/pointer.js'
import Action from '../ui/Action.jsx'
import BrandMark from '../ui/BrandMark.jsx'
import CampaignImage from '../ui/CampaignImage.jsx'

function HeroArtwork() {
  const [still, mono, ritual] = projects

  return (
    <figure className="hero-art" data-hero-art onPointerMove={movePointer} onPointerLeave={resetPointer} onPointerCancel={resetPointer}>
      <div className="art-grid" aria-hidden="true">
        {['nw', 'ne', 'sw', 'se'].map((corner) => <BrandMark key={corner} kind="corner" className={`art-corner art-corner-${corner}`} size={19} />)}
      </div>
      <div className="art-annotation art-annotation-top eyebrow" aria-hidden="true" data-hero-annotation>
        <BrandMark kind="crosshair" size={13} /> Creative direction / 01
      </div>
      <span className="art-annotation art-annotation-side eyebrow" aria-hidden="true" data-hero-annotation>Frame study</span>
      <div className="hero-stack" aria-hidden="true">
        <div className="hero-poster">
          <CampaignImage project={still} decorative priority sizes="(max-width: 768px) 45vw, 25vw" />
          <div className="poster-edition">STILL<br /><small>DAILY SKINCARE</small></div>
          <span className="poster-footer">The quiet in your routine.</span>
        </div>
        <div className="hero-phone">
          <div className="phone-screen">
            <CampaignImage project={mono} decorative eager sizes="(max-width: 768px) 28vw, 16vw" />
            <span className="phone-camera" />
            <span className="phone-edition">MONO</span>
            <span className="phone-footer">Less, in form. <BrandMark kind="arrow" size={11} /></span>
          </div>
        </div>
        <div className="hero-print">
          <CampaignImage project={ritual} decorative eager sizes="(max-width: 768px) 21vw, 13vw" />
          <span className="print-edition">RITUAL</span>
          <span className="print-footer">Make it a ritual.</span>
        </div>
      </div>
      <a href="#work" className="hero-art-link" data-cursor="explore" aria-label="Explore campaign studies">
        <span className="hero-art-arrow" data-hero-annotation><BrandMark kind="arrow" size={17} /></span>
      </a>
      <figcaption className="art-caption eyebrow" data-hero-annotation>
        <span>Campaign studies</span><span className="art-caption-rule" /><span>01–03</span>
      </figcaption>
    </figure>
  )
}

export default function Hero({ onContact }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero-inner">
        <div className="hero-grid grid-system">
          <div className="hero-copy">
            <p className="eyebrow hero-label" data-intro-label>
              <BrandMark kind="asterisk" size={19} data-intro-mark />
              <span>Independent creative studio — Est. for the digital world</span>
            </p>
            <h1 id="hero-title" className="hero-title">
              <span className="title-mask"><span data-hero-line>Made to be <em>seen.</em></span></span>{' '}
              <span className="title-mask"><span data-hero-line>Built to perform.</span></span>
            </h1>
            <p className="hero-description" data-hero-support>We create performance-driven social advertising and digital experiences for brands that refuse to blend in.</p>
            <div className="hero-actions" data-hero-support>
              <Action href="#work">Explore our work</Action>
              <button type="button" className="text-link hero-secondary" onClick={onContact}>Start a conversation</button>
            </div>
          </div>
          <HeroArtwork />
        </div>
        <div className="hero-foot" data-hero-support>
          <a className="scroll-cue eyebrow" href="#about"><ArrowDown size={14} strokeWidth={1.5} aria-hidden="true" /> Scroll to explore</a>
          <span className="eyebrow hero-discipline">Creative direction / Paid social</span>
        </div>
      </div>
    </section>
  )
}
