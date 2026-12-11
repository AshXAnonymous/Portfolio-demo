import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap.js'

const campaignMasks = {
  still: 'inset(0 0 15% 0)',
  mono: 'inset(0 16% 0 0)',
  ritual: 'inset(8% 1% 8% 1%)',
}

function revealElement(element, duration) {
  if (element.dataset.symbolReveal === 'rotate') {
    gsap.from(element, { rotation: -90, transformOrigin: '50% 50%', duration, ease: 'power3.out', clearProps: 'transform' })
  } else if (element.dataset.symbolReveal === 'draw') {
    gsap.fromTo(element.querySelector('path'), { strokeDasharray: '1 1', strokeDashoffset: 1 }, {
      strokeDashoffset: 0, duration, ease: 'power2.out', clearProps: 'strokeDasharray,strokeDashoffset',
    })
  } else if (element.hasAttribute('data-image-reveal')) {
    const mask = campaignMasks[element.dataset.imageReveal] ?? 'inset(0 0 10% 0)'
    gsap.fromTo(element, { clipPath: mask }, {
      clipPath: 'inset(0 0 0% 0)', duration, ease: 'power3.out', clearProps: 'clipPath',
    })
  } else if (element.hasAttribute('data-heading-reveal')) {
    gsap.fromTo(element, { y: 12, clipPath: 'inset(0 0 14% 0)' }, {
      y: 0, clipPath: 'inset(0 0 0% 0)', duration, ease: 'power3.out', clearProps: 'transform,clipPath',
    })
  } else {
    gsap.from(element, { y: 18, opacity: 0, duration, ease: 'power2.out', clearProps: 'transform,opacity' })
  }
}

export function useStudioMotion(root) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia(root)

    media.add('(prefers-reduced-motion: no-preference)', (context) => {
      const scope = root.current
      const revealDuration = parseFloat(getComputedStyle(scope).getPropertyValue('--duration-image')) / 1000
      const entrance = gsap.timeline({ defaults: { ease: 'power3.out', duration: revealDuration } })

      entrance
        .from('[data-intro-label]', { y: 7, opacity: 0, stagger: 0.035, duration: 0.46, clearProps: 'transform,opacity' })
        .from('[data-intro-mark]', { rotation: -90, transformOrigin: '50% 50%', duration: 0.64, clearProps: 'transform' }, 0.04)
        .from('[data-hero-line]', { yPercent: 105, stagger: 0.10, duration: 0.72, clearProps: 'transform' }, 0.10)
        .from('[data-hero-support]', { y: 9, opacity: 0, stagger: 0.06, duration: 0.50, clearProps: 'transform,opacity' }, 0.30)
        .from('[data-hero-art]', { y: 20, scale: 0.982, opacity: 0.78, duration: 0.73, clearProps: 'transform,opacity' }, 0.39)
        .from('[data-hero-annotation]', { y: 4, opacity: 0, stagger: 0.048, duration: 0.42, clearProps: 'transform,opacity' }, 0.59)

      const marquee = scope.querySelector('[data-marquee]')
      gsap.fromTo(marquee, { '--marquee-offset': '0px' }, {
        '--marquee-offset': '-190px', ease: 'none',
        scrollTrigger: { trigger: marquee, start: 'top bottom', end: 'bottom top', scrub: true },
      })

      const timeline = scope.querySelector('[data-process-line]')
      gsap.fromTo(timeline, { '--process-progress': 0 }, {
        '--process-progress': 1, ease: 'none',
        scrollTrigger: { trigger: timeline, start: 'top 92%', end: 'bottom 46%', scrub: true },
      })

      if (typeof IntersectionObserver === 'undefined') return

      const observer = new IntersectionObserver((entries) => {
        context.add(() => {
          entries.forEach(({ isIntersecting, target }) => {
            if (!isIntersecting) return
            observer.unobserve(target)
            revealElement(target, revealDuration)
          })
        })
      }, { rootMargin: '0px 0px -7% 0px' })

      scope.querySelectorAll('[data-reveal], [data-image-reveal], [data-heading-reveal], [data-symbol-reveal]')
        .forEach((element) => observer.observe(element))

      return () => {
        observer.disconnect()
        observer.takeRecords()
      }
    })

    media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      let active = true
      let dispose

      import('lenis').then(({ default: Lenis }) => {
        if (!active) return

        const lenis = new Lenis({ lerp: 0.105 })
        const tick = (time) => lenis.raf(time * 1000)
        lenis.on('scroll', ScrollTrigger.update)
        gsap.ticker.add(tick)
        dispose = () => {
          gsap.ticker.remove(tick)
          lenis.destroy()
        }
      })

      return () => {
        active = false
        dispose?.()
      }
    })

    return () => media.revert()
  }, [root])
}
