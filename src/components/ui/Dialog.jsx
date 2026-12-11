import { useLayoutEffect, useRef } from 'react'
import { LazyMotion, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { X } from 'lucide-react'

const loadFeatures = () => import('./dialogMotion.js').then((module) => module.default)

export default function Dialog({ titleId, onDismiss, children, className = '', closeLabel = 'Close dialog' }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()

  useLayoutEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    dialog.showModal()

    return () => {
      dialog.close()
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className={`studio-dialog ${className}`}
      aria-labelledby={titleId}
      data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); onDismiss() }}
      onClick={(event) => { if (event.target === event.currentTarget) onDismiss() }}
    >
      <LazyMotion features={loadFeatures} strict>
        <m.div className="dialog-panel" initial={reduceMotion ? false : { opacity: 0.9, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.22, ease: 'easeOut' }}>
          <button type="button" className="dialog-close" onClick={onDismiss} aria-label={closeLabel}>
            <X size={23} strokeWidth={1.5} aria-hidden="true" />
          </button>
          {children}
        </m.div>
      </LazyMotion>
    </dialog>
  )
}
