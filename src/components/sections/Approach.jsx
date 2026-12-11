import BrandMark from '../ui/BrandMark.jsx'

const disciplines = ['Strategy', 'Design', 'Creative', 'Performance']

function EditorialMarquee() {
  return (
    <div className="shell editorial-marquee" data-marquee>
      <span className="sr-only">{disciplines.join(', ')}</span>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1, 2].map((copy) => (
          <div className="marquee-set" key={copy}>
            {disciplines.map((discipline) => <span key={discipline}>{discipline}<BrandMark kind="asterisk" size={13} /></span>)}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Approach() {
  return (
    <section className="approach section-space" id="about" aria-labelledby="approach-title">
      <div className="shell grid-system approach-grid">
        <p className="eyebrow section-index" data-reveal>01 / Our approach</p>
        <div className="approach-content">
          <h2 id="approach-title" className="display display-approach" data-heading-reveal>
            Good creative gets attention.<br className="wide-break" /> Great creative <em>gives it a purpose.</em>
          </h2>
          <p className="section-copy approach-description">We bring strategy, design and storytelling together to create advertising that feels relevant, looks distinctive and works with intention.</p>
        </div>
      </div>
      <EditorialMarquee />
    </section>
  )
}
