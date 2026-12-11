import { projects } from '../../data/studio.js'
import { movePointer, resetPointer } from '../../utils/pointer.js'
import CampaignImage from '../ui/CampaignImage.jsx'
import Dialog from '../ui/Dialog.jsx'
import BrandMark from '../ui/BrandMark.jsx'

function ProjectArt({ project }) {
  return (
    <span className={`project-art project-art-${project.id}`}>
      <CampaignImage project={project} className="project-main-image" sizes={project.id === 'mono' ? '(max-width: 768px) 65vw, 45vw' : '(max-width: 768px) 65vw, 69vw'} />
      <span className="project-art-type" aria-hidden="true">
        <span className="project-art-brand">{project.name}</span>
        <span className="project-art-line">{project.line}</span>
      </span>
      <span className="project-inset" aria-hidden="true">
        <CampaignImage project={project} decorative sizes={project.id === 'ritual' ? '16vw' : '30vw'} />
        <span>{project.name}</span>
      </span>
      <BrandMark kind="corner" className="project-registration project-registration-start" size={20} />
      <BrandMark kind="corner" className="project-registration project-registration-end" size={20} />
    </span>
  )
}

function Project({ project, onPreview }) {
  return (
    <article className={`work-project work-project-${project.id}`}>
      <div className="project-media" data-image-reveal={project.id} onPointerMove={movePointer} onPointerLeave={resetPointer} onPointerCancel={resetPointer}>
        <ProjectArt project={project} />
        <button className="project-preview" type="button" onClick={() => onPreview(project)} data-cursor="view" aria-label={`View ${project.name} concept`} aria-haspopup="dialog">
          <span className="project-arrow"><BrandMark kind="arrow" size={23} /></span>
        </button>
        <span className="project-scope eyebrow" aria-hidden="true"><BrandMark kind="crosshair" size={13} />{project.scope}</span>
      </div>
      <div className="project-meta" data-reveal>
        <span className="eyebrow project-number">{project.number} / Concept</span>
        <h3>{project.name}</h3>
        <p>{project.category}</p>
        {project.id === 'mono' && <p className="project-note">{project.line} An editorial study in shape and silhouette.</p>}
      </div>
    </article>
  )
}

export function ProjectDialog({ project, onDismiss }) {
  return (
    <Dialog titleId="project-dialog-title" onDismiss={onDismiss} className="project-dialog">
      <div className="project-dialog-visual"><CampaignImage project={project} priority sizes="(max-width: 640px) 92vw, 460px" /></div>
      <div className="project-dialog-content">
        <p className="eyebrow">{project.number} / Conceptual campaign</p>
        <h2 id="project-dialog-title" className="display">{project.name}</h2>
        <p className="project-dialog-category">{project.category}</p>
        <p>{project.description}</p>
        <p className="eyebrow project-dialog-scope">{project.scope}</p>
      </div>
    </Dialog>
  )
}

export default function Work({ onPreview }) {
  const [still, mono, ritual] = projects

  return (
    <section className="selected-work" id="work" aria-labelledby="work-title">
      <div className="shell work-opening">
        <div className="work-heading" data-reveal>
          <div>
            <p className="eyebrow section-index">02 / Portfolio</p>
            <h2 id="work-title" className="display">Selected work.</h2>
          </div>
          <p className="eyebrow work-kicker"><BrandMark kind="frames" size={19} />Conceptual campaigns / Creative explorations</p>
        </div>
        <div className="work-list">{[still, mono].map((project) => <Project key={project.id} project={project} onPreview={onPreview} />)}</div>
      </div>
      <div className="work-final dark-section">
        <div className="shell">
          <Project project={ritual} onPreview={onPreview} />
        </div>
      </div>
    </section>
  )
}
