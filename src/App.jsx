import About from './components/About'
import Achievements from './components/Achievements'
import ContactCta from './components/ContactCta'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import PerformanceHighlights from './components/PerformanceHighlights'
import PracticeVideos from './components/PracticeVideos'
import Sponsorship from './components/Sponsorship'
import { profileData } from './data/profileData'

function App() {
  return (
    <div className="page">
      <Navbar />
      <Hero data={profileData} />
      <main>
        <About data={profileData} />
        <Achievements data={profileData} />
        <PerformanceHighlights data={profileData} />
        <PracticeVideos data={profileData} />
        <Gallery data={profileData} />
        <Sponsorship data={profileData} />
        <ContactCta data={profileData} />
      </main>
      <Footer data={profileData} />
    </div>
  )
}

export default App
