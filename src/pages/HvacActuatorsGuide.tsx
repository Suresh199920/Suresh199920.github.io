import { useEffect, useRef } from 'react'
import { hvacActuatorsGuideHtml } from '../data/hvacActuatorsGuide'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import '../styles/hvac-actuators.css'

/**
 * Field guide adapted from the standalone HVAC Actuators site. The guide
 * markup is rendered as-is so the inline SVG schematics and article photos
 * stay intact, while this component wires the guide's interactions (sticky
 * section nav, scroll spy, reveals and photo lightbox) into the React page.
 */
export function HvacActuatorsGuide() {
  const rootRef = useRef<HTMLDivElement>(null)

  useDocumentMeta({
    title: '4 Types of Actuators in HVAC (Damper & Valve)',
    description:
      'A field guide to spring return on/off, air volume modulating, chilled water on/off and PIBCV modulating actuators — diagrams, equipment photos, applications and a comparison table.',
    path: '/knowledge-hub/types-of-actuators-in-hvac',
    image: '/assets/knowledge/hvac-actuators/Types-of-Actuators-in-HVAC.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '4 Types of Actuators in HVAC (Damper & Valve)',
      description:
        'A field guide to HVAC damper and valve actuators: spring return on/off, air volume modulating, chilled water on/off and PIBCV modulating.',
      image:
        'https://suresh199920.github.io/assets/knowledge/hvac-actuators/Types-of-Actuators-in-HVAC.jpg',
      datePublished: '2024-03-26',
      inLanguage: 'en',
      author: { '@type': 'Person', name: 'Eng. Sureshkumar', url: 'https://suresh199920.github.io/' },
      mainEntityOfPage:
        'https://suresh199920.github.io/knowledge-hub/types-of-actuators-in-hvac',
    },
  })

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const controller = new AbortController()
    const { signal } = controller
    const observers: IntersectionObserver[] = []

    const navToggle = root.querySelector<HTMLButtonElement>('#navToggle')
    const navLinks = root.querySelector<HTMLElement>('#navLinks')
    const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('.nav-links a'))

    /* ---------- Mobile section navigation ---------- */
    const closeNav = () => {
      if (!navLinks || !navToggle) return
      navLinks.classList.remove('active')
      navToggle.classList.remove('active')
      navToggle.setAttribute('aria-expanded', 'false')
    }

    if (navToggle && navLinks) {
      navToggle.addEventListener(
        'click',
        () => {
          const open = navLinks.classList.toggle('active')
          navToggle.classList.toggle('active', open)
          navToggle.setAttribute('aria-expanded', String(open))
        },
        { signal },
      )

      links.forEach((link) => link.addEventListener('click', closeNav, { signal }))

      document.addEventListener(
        'click',
        (event) => {
          if (!navLinks.classList.contains('active')) return
          const target = event.target as Node | null
          if (target && (navLinks.contains(target) || navToggle.contains(target))) return
          closeNav()
        },
        { signal },
      )

      document.addEventListener(
        'keydown',
        (event) => {
          if (event.key === 'Escape') closeNav()
        },
        { signal },
      )
    }

    /* ---------- Reveal on scroll ---------- */
    const revealItems = Array.from(root.querySelectorAll<HTMLElement>('.reveal'))
    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('in'))
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return
            entry.target.classList.add('in')
            observer.unobserve(entry.target)
          })
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
      )
      revealItems.forEach((el) => revealObserver.observe(el))
      observers.push(revealObserver)
    }

    /* ---------- Scroll spy for the section navigation ---------- */
    const sectionIds = links
      .map((link) => link.getAttribute('href'))
      .filter((href): href is string => Boolean(href && href.startsWith('#')))
      .map((href) => href.slice(1))

    const sections = sectionIds
      .map((id) => root.querySelector<HTMLElement>(`#${id}`))
      .filter((section): section is HTMLElement => Boolean(section))

    const setActive = (id: string) => {
      links.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`)
      })
    }

    if ('IntersectionObserver' in window && sections.length) {
      const spyObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
          if (visible.length) setActive(visible[0].target.id)
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.1, 0.3, 0.6] },
      )
      sections.forEach((section) => spyObserver.observe(section))
      observers.push(spyObserver)

      window.addEventListener(
        'scroll',
        () => {
          if (root.getBoundingClientRect().top > -160) setActive('top')
        },
        { passive: true, signal },
      )
    }

    /* ---------- Equipment photo lightbox ---------- */
    const lightbox = root.querySelector<HTMLElement>('#photoLightbox')
    const lightboxImg = root.querySelector<HTMLImageElement>('#lightboxImg')
    const lightboxCaption = root.querySelector<HTMLElement>('#lightboxCaption')
    const lightboxClose = root.querySelector<HTMLButtonElement>('#lightboxClose')
    const photoTriggers = Array.from(
      root.querySelectorAll<HTMLImageElement>('.feature-media img, .photo-frame img'),
    )

    const closeLightbox = () => {
      if (!lightbox) return
      lightbox.classList.remove('open')
      lightbox.setAttribute('aria-hidden', 'true')
      document.body.style.overflow = ''
    }

    const openLightbox = (img: HTMLImageElement) => {
      if (!lightbox || !lightboxImg) return
      lightboxImg.src = img.currentSrc || img.src
      lightboxImg.alt = img.alt || ''
      if (lightboxCaption) {
        lightboxCaption.textContent = img.dataset.caption || img.alt || ''
      }
      lightbox.classList.add('open')
      lightbox.setAttribute('aria-hidden', 'false')
      document.body.style.overflow = 'hidden'
    }

    photoTriggers.forEach((img) => {
      img.setAttribute('tabindex', '0')
      img.setAttribute('role', 'button')
      img.setAttribute('aria-label', `Enlarge photo: ${img.alt || 'equipment photograph'}`)
      img.addEventListener('click', () => openLightbox(img), { signal })
      img.addEventListener(
        'keydown',
        (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            openLightbox(img)
          }
        },
        { signal },
      )
    })

    if (lightbox) {
      lightbox.addEventListener(
        'click',
        (event) => {
          if (event.target === lightbox) closeLightbox()
        },
        { signal },
      )
      document.addEventListener(
        'keydown',
        (event) => {
          if (event.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox()
        },
        { signal },
      )
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox, { signal })

    return () => {
      controller.abort()
      observers.forEach((observer) => observer.disconnect())
      if (lightbox && lightbox.classList.contains('open')) closeLightbox()
    }
  }, [])

  return (
    <div className="hvac-guide" ref={rootRef}>
      <div dangerouslySetInnerHTML={{ __html: hvacActuatorsGuideHtml }} />
    </div>
  )
}
