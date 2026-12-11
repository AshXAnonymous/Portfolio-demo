import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap.js'
import { pointerQuery } from '../../utils/pointer.js'
import BrandMark from './BrandMark.jsx'

export default function ContextCursor({ root }) {
  const ref = useRef(null)

  useEffect(() => {
    const cursor = ref.current
    const scope = root.current
    const media = gsap.matchMedia()

    media.add(pointerQuery, () => {
      const x = gsap.quickTo(cursor, 'x', { duration: 0.24, ease: 'power3.out' })
      const y = gsap.quickTo(cursor, 'y', { duration: 0.24, ease: 'power3.out' })

      function hide() {
        cursor.removeAttribute('data-mode')
      }

      function follow(event) {
        const hotspot = event.pointerType === 'mouse' && event.target.closest('[data-cursor]')
        if (!hotspot || scope.querySelector('dialog[open]')) {
          hide()
          return
        }

        const mode = hotspot.dataset.cursor
        const size = mode === 'direction' ? 34 : 64
        const left = event.clientX + (event.clientX + size + 18 > window.innerWidth ? -size - 14 : 14)
        const top = event.clientY + (event.clientY + size + 18 > window.innerHeight ? -size - 14 : 14)

        if (!cursor.dataset.mode) {
          x(left, left)
          y(top, top)
        } else {
          x(left)
          y(top)
        }

        if (cursor.dataset.mode !== mode) cursor.dataset.mode = mode
      }

      scope.addEventListener('pointermove', follow, { passive: true })
      scope.addEventListener('pointerleave', hide)
      scope.addEventListener('pointerdown', hide, { passive: true })
      scope.addEventListener('focusin', hide)
      window.addEventListener('scroll', hide, { passive: true })
      window.addEventListener('blur', hide)

      return () => {
        hide()
        scope.removeEventListener('pointermove', follow)
        scope.removeEventListener('pointerleave', hide)
        scope.removeEventListener('pointerdown', hide)
        scope.removeEventListener('focusin', hide)
        window.removeEventListener('scroll', hide)
        window.removeEventListener('blur', hide)
        x.tween.kill()
        y.tween.kill()
      }
    })

    return () => media.revert()
  }, [root])

  return (
    <div className="context-cursor" ref={ref} aria-hidden="true">
      <span className="cursor-view">View</span>
      <span className="cursor-explore">Explore</span>
      <BrandMark className="cursor-direction" kind="arrow" size={18} />
    </div>
  )
}
