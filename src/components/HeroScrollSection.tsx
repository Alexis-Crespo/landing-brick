import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import TowerCanvas from './TowerCanvas'

gsap.registerPlugin(ScrollTrigger)

export default function HeroScrollSection() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const heroContentRef = useRef<HTMLDivElement>(null)
  const towerContainerRef = useRef<HTMLDivElement>(null)
  const section2Ref = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const bgOverlayRef = useRef<HTMLDivElement>(null)

  const rotationProxy = useRef({ y: 0 })
  const scaleProxy = useRef({ s: 1.25 })

  useGSAP(() => {
    const wrapper = wrapperRef.current
    const heroContent = heroContentRef.current
    const towerContainer = towerContainerRef.current
    const section2 = section2Ref.current
    if (!wrapper || !heroContent || !towerContainer || !section2) return

    gsap.set(section2, { opacity: 0, y: 20 })
    gsap.set(bgOverlayRef.current, { opacity: 0 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapper,
        start: 'top top',
        end: '+=80%',
        scrub: true,
        pin: true,
        anticipatePin: 1,
      },
    })

    // Torre: movimiento — más a la derecha en móvil para dar espacio al texto
    const mobile = window.innerWidth < 768
    if (mobile) scaleProxy.current.s = 0.85
    tl.to(towerContainer, {
      x: mobile ? '+40vw' : '+36vw',
      y: mobile ? '-26vh' : '-42vh',
      ease: 'none',
      duration: 1,
    }, 0)

    // Torre: giro sutil (35°)
    tl.to(rotationProxy.current, { y: Math.PI * 0.19, ease: 'none', duration: 1 }, 0)


    // Parallax fondo: nubes suben = sensación de que NOSOTROS bajamos
    tl.to(bgRef.current, { backgroundPositionY: '75%', ease: 'none', duration: 1 }, 0)

    // Background: nubes → blanco
    tl.to(bgOverlayRef.current, { opacity: 1, ease: 'none', duration: 0.5 }, 0.5)

    // Hero text: desliza hacia abajo y desaparece
    tl.to(heroContent, { opacity: 0, y: 80, ease: 'none', duration: 0.45 }, 0)

    // Section 2: aparece
    tl.to(section2, { opacity: 1, y: 0, ease: 'none', duration: 0.55 }, 0.4)
  }, { scope: wrapperRef })

  return (
    <div
      ref={wrapperRef}
      id="home"
      className="relative w-full overflow-hidden"
      style={{ height: '100vh' }}
    >
      {/* Layer 1: nubes.jpg con parallax */}
      <div
        ref={bgRef}
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(/nubes.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 50%',
          zIndex: 0,
        }}
      />

      {/* Layer 2: white overlay */}
      <div
        ref={bgOverlayRef}
        className="absolute inset-0"
        style={{ backgroundColor: '#F7F7F5', zIndex: 1 }}
      />

      {/* ── HERO TEXT — centrado, grande, negro ── */}
      <div
        ref={heroContentRef}
        className="absolute inset-x-0 flex justify-center items-center pointer-events-none top-[15%] bottom-[40%] min-[895px]:top-[-1%] min-[930px]:top-[-6%] min-[1200px]:top-[-13%]"
        style={{ zIndex: 10 }}
      >
        <h1
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: 'clamp(3.2rem, 8vw, 6.5rem)',
            fontWeight: 700,
            color: '#0A0A0A',
            letterSpacing: '0.12em',
            textAlign: 'center',
            lineHeight: 1.05,
            textTransform: 'uppercase',
          }}
        >
          Invest in the<br />Real Estate
        </h1>
      </div>

      {/* ── SECTION 2 CONTENT — izquierda, sobre fondo blanco ── */}
      <div
        ref={section2Ref}
        className="absolute left-0 top-[18%] bottom-0 flex flex-col justify-start pt-10 md:justify-start md:pt-[12%] px-5 md:px-16 lg:px-28 w-[55%] md:w-1/2"
        style={{ zIndex: 5 }}
      >
        <h2
          className="font-bold leading-[1.1] mb-3"
          style={{
            fontFamily: 'Montserrat, sans-serif',
            color: '#0F172A',
            fontSize: 'clamp(1.55rem, 6vw, 4rem)',
          }}
        >
          Invest in the real estate sector easily and securely
        </h2>

        <p
          className="text-xs md:text-sm leading-relaxed mb-5"
          style={{ fontFamily: 'Montserrat, sans-serif', color: '#64748B' }}
        >
          Access exclusive real estate projects directly from your phone
        </p>

        <button
          className="w-auto px-5 md:px-7 py-2 md:py-3 rounded-xl text-white font-semibold text-xs md:text-sm"
          style={{ backgroundColor: '#1534C0', fontFamily: 'Montserrat, sans-serif' }}
        >
          Create account
        </button>
      </div>

      {/* ── 3D TOWER CANVAS ── */}
      <div
        ref={towerContainerRef}
        className="absolute"
        style={{ left: 0, top: '38vh', width: '100%', height: 'clamp(90vh, 110vh, 120vh)', zIndex: 20 }}
      >
        <TowerCanvas
          rotationProxy={rotationProxy}
          scaleProxy={scaleProxy}
          style={{ width: '100%', height: '100%', background: 'transparent' }}
        />
      </div>
    </div>
  )
}
