export const pointerQuery = '(min-width: 769px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

const motionPreference = typeof window !== 'undefined' && window.matchMedia(pointerQuery)
const pendingFrames = new WeakMap()
const normalise = (value) => Math.max(-0.5, Math.min(value - 0.5, 0.5))

export function movePointer(event) {
  if (event.pointerType !== 'mouse' || !motionPreference?.matches) return

  const element = event.currentTarget
  const point = pendingFrames.get(element)
  if (point) {
    point.x = event.clientX
    point.y = event.clientY
    return
  }

  const next = { x: event.clientX, y: event.clientY }
  next.frame = requestAnimationFrame(() => {
    pendingFrames.delete(element)
    if (!element.isConnected || !motionPreference.matches) return

    const bounds = element.getBoundingClientRect()
    element.style.setProperty('--pointer-x', normalise((next.x - bounds.left) / bounds.width))
    element.style.setProperty('--pointer-y', normalise((next.y - bounds.top) / bounds.height))
  })
  pendingFrames.set(element, next)
}

export function resetPointer(event) {
  const element = event.currentTarget
  const point = pendingFrames.get(element)
  if (point) cancelAnimationFrame(point.frame)
  pendingFrames.delete(element)
  element.style.removeProperty('--pointer-x')
  element.style.removeProperty('--pointer-y')
}
