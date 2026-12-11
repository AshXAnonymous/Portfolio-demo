import { movePointer, resetPointer } from '../../utils/pointer.js'
import BrandMark from './BrandMark.jsx'

export default function Action({ href, onClick, children, className = '' }) {
  const Element = href ? 'a' : 'button'

  return (
    <Element
      className={`action ${className}`}
      {...(href ? { href } : { type: 'button' })}
      onClick={onClick}
      data-cursor="direction"
      onPointerMove={movePointer}
      onPointerLeave={resetPointer}
      onPointerCancel={resetPointer}
    >
      <span>{children}</span>
      <BrandMark kind="arrow" size={17} />
    </Element>
  )
}
