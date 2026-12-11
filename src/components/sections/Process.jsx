import { process } from '../../data/studio.js'
import BrandMark from '../ui/BrandMark.jsx'

const stageMarks = ['crosshair', 'corner', 'asterisk', 'frames']

export default function Process() {
  return (
    <section className="process section-space dark-section" aria-labelledby="process-title">
      <div className="shell">
        <div className="process-heading">
          <p className="eyebrow section-index">04 / How we work</p>
          <h2 className="display" id="process-title" data-heading-reveal>From first thought<br />to final frame.</h2>
        </div>
        <div className="timeline" data-process-line>
          <div className="timeline-track" aria-hidden="true"><span /></div>
          <ol>
            {process.map((stage, index) => (
              <li key={stage.number}>
                <span className="timeline-mark">
                  <BrandMark kind={stageMarks[index]} data-symbol-reveal={stageMarks[index] === 'asterisk' ? 'rotate' : 'draw'} />
                </span>
                <span className="eyebrow timeline-number">{stage.number}</span>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
