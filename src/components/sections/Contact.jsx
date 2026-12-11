import { useState } from 'react'
import { movePointer, resetPointer } from '../../utils/pointer.js'
import Action from '../ui/Action.jsx'
import Dialog from '../ui/Dialog.jsx'
import BrandMark from '../ui/BrandMark.jsx'

export function ContactDialog({ onDismiss }) {
  const [preview, setPreview] = useState(null)

  function previewEnquiry(event) {
    event.preventDefault()
    setPreview(Object.fromEntries(new FormData(event.currentTarget)))
  }

  return (
    <Dialog titleId="contact-dialog-title" onDismiss={onDismiss} className="contact-dialog">
      <p className="eyebrow">Concept demonstration</p>
      <h2 id="contact-dialog-title" className="display">Start a conversation.</h2>
      <p className="contact-dialog-note" id="contact-dialog-note">Try the enquiry form here. Your details stay in this open page.</p>
      <form aria-describedby="contact-dialog-note" onSubmit={previewEnquiry} onChange={() => setPreview(null)}>
        <label htmlFor="contact-name">Your name</label>
        <input id="contact-name" name="name" autoComplete="name" maxLength={100} required />
        <label htmlFor="contact-email">Email address</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required />
        <label htmlFor="contact-project">What are you building?</label>
        <textarea id="contact-project" name="project" rows={4} maxLength={1500} required />
        <button type="submit" className="action"><span>Preview enquiry</span><BrandMark kind="arrow" size={17} /></button>
        <p className="form-status" role="status">{preview && 'Enquiry preview complete. No message was sent.'}</p>
      </form>
      {preview && (
        <dl className="enquiry-preview">
          <dt>From</dt>
          <dd>{preview.name} · {preview.email}</dd>
          <dt>Project brief</dt>
          <dd>{preview.project}</dd>
        </dl>
      )}
    </Dialog>
  )
}

export default function Contact({ onContact }) {
  return (
    <section className="contact section-space" id="contact" aria-labelledby="contact-title">
      <div className="shell contact-grid grid-system">
        <div className="contact-copy">
          <p className="eyebrow section-index" data-reveal>06 / Get in touch</p>
          <h2 className="display" id="contact-title" data-heading-reveal>Let&apos;s make<br className="wide-break" /> something worth <em>seeing.</em></h2>
          <p className="section-copy">Tell us what you&apos;re building. We&apos;ll explore how thoughtful creative can bring it to life.</p>
          <Action onClick={onContact}>Start a conversation</Action>
        </div>
        <div className="contact-mark" aria-hidden="true" onPointerMove={movePointer} onPointerLeave={resetPointer}>
          <div className="contact-emblem">
            <BrandMark kind="corner" className="contact-corner" size={22} />
            <BrandMark kind="arrow" className="contact-arrow" strokeWidth={0.52} data-symbol-reveal="draw" />
            <BrandMark kind="monogram" className="contact-monogram" size={25} />
          </div>
        </div>
      </div>
    </section>
  )
}
