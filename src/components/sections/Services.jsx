import { useState } from 'react'
import { projects, services } from '../../data/studio.js'
import CampaignImage from '../ui/CampaignImage.jsx'
import BrandMark from '../ui/BrandMark.jsx'

const serviceMarks = { strategy: 'crosshair', social: 'corner', brand: 'monogram', campaign: 'frames' }

function ServiceVisual({ service, className = '' }) {
  const project = projects.find(({ id }) => id === service.project)

  return (
    <div className={`service-visual service-visual-${service.treatment} ${className}`} aria-hidden="true">
      <CampaignImage project={project} decorative sizes="(max-width: 768px) 80vw, 35vw" />
      <BrandMark kind={serviceMarks[service.treatment]} className="service-visual-mark" size={25} />
      <span className="service-visual-type">{project.name}</span>
      <span className="service-visual-index eyebrow">{service.number} / {service.title}</span>
    </div>
  )
}

export default function Services() {
  const [active, setActive] = useState(0)

  return (
    <section className="services section-space dark-section" id="services" aria-labelledby="services-title">
      <div className="shell">
        <p className="eyebrow section-index" data-reveal>03 / What we do</p>
        <h2 className="display" id="services-title" data-heading-reveal>Creative with<br />commercial intent.</h2>
        <div className="services-grid grid-system">
          <div className="service-preview" id="service-preview" data-image-reveal>
            {services.map((service, index) => <ServiceVisual key={service.number} service={service} className={active === index ? 'is-active' : ''} />)}
          </div>
          <ol className="service-list">
            {services.map((service, index) => (
              <li className={active === index ? 'is-active' : ''} key={service.number} onPointerEnter={(event) => { if (event.pointerType === 'mouse') setActive(index) }}>
                <span className="eyebrow service-number">{service.number}</span>
                <div className="service-body">
                  <h3 className="service-title">
                    <button type="button" aria-controls="service-preview" aria-pressed={index === active} onFocus={() => setActive(index)} onClick={() => setActive(index)}>{service.title}</button>
                    <span>{service.title}</span>
                  </h3>
                  <p>{service.description}</p>
                  <div className="service-inline-preview"><ServiceVisual service={service} /></div>
                </div>
                <BrandMark kind="arrow" className="service-arrow" size={22} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
