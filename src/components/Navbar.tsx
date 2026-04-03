import { useEffect, useRef, useState } from 'react'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Why invest?', href: '#why-invest' },
  { label: 'Projects', href: '#projects' },
]

export default function Navbar() {
  const [viewportWidth, setViewportWidth] = useState(0)
  const [visible, setVisible] = useState(true)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const update = () => setViewportWidth(window.innerWidth)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      if (currentY < 10) {
        setVisible(true)
      } else if (currentY < lastScrollY.current) {
        setVisible(true)
      } else if (currentY > lastScrollY.current + 4) {
        setVisible(false)
      }
      lastScrollY.current = currentY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-in-out"
      style={{ transform: visible ? 'translateY(0)' : 'translateY(-100%)' }}
    >
      <nav className="w-full px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex-shrink-0">
          <img
            src="/logo-brick.png"
            alt="Landing Brick"
            className="h-11 w-auto object-contain"
          />
        </a>

        <div className="flex items-center gap-6 ml-auto">
          {/* Nav links — desktop */}
          <ul className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-base font-bold text-black hover:text-[#1534C0] transition-colors duration-200 tracking-wide"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li
              className="text-base font-bold text-black tabular-nums tracking-wide select-none"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
              aria-live="polite"
            >
              {viewportWidth}px
            </li>
          </ul>

          {/* Viewport width — mobile (same lectura que desktop) */}
          <span
            className="md:hidden text-sm font-bold text-black tabular-nums select-none"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
            aria-live="polite"
          >
            {viewportWidth}px
          </span>

          {/* Mobile hamburger */}
          <button type="button" className="md:hidden text-black" aria-label="Abrir menú">
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  )
}
