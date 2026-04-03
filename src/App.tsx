import Navbar from './components/Navbar'
import HeroScrollSection from './components/HeroScrollSection'

export default function App() {
  return (
    <main className="bg-[#0A0A0A] text-white">
      <Navbar />
      <HeroScrollSection />
      {/* Spacer so the pinned section has room to unpin */}
      <div style={{ height: '100vh', background: '#0A0A0A' }} />
    </main>
  )
}
