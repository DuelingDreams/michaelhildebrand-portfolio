import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Apps from './components/Apps'
import Recruiting from './components/Recruiting'
import Services from './components/Services'
import TechStack from './components/TechStack'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0a0f1e] text-white overflow-x-hidden">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Apps />
          <Recruiting />
          <Services />
          <TechStack />
          <Contact />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
