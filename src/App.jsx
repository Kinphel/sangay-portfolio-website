import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/navbar/Navbar'
import Cursor from './components/ui/Cursor'
import ScrollToTop from './components/ui/ScrollToTop'
import Home from './pages/home/Home'
import About from './pages/about/About'
import Experience from './pages/experience/Experience'
import Projects from './pages/projects/Projects'
import Contact from './pages/contact/Contact'
import InNeed from './pages/art-room/inneed/InNeed'
import Project2 from './pages/art-room/project2/Project2'
import Project3 from './pages/art-room/project3/Project3'

// Global dark mode styles injected as a style tag
const darkModeStyles = `
  .dark .hero-section {
    background: linear-gradient(135deg,#060a14 0%,#0f0d0b 50%,#0d0714 100%) !important;
  }
  .dark .hero-title-text {
    color: #FAF7F2 !important;
  }
  .dark .hero-sub-text {
    color: #C8B89A !important;
  }
  .dark .hero-greeting {
    color: #8B6F47 !important;
  }
  .dark .section-title {
    color: #FAF7F2 !important;
  }
  .dark .section-title em {
    color: var(--accent) !important;
  }
  .dark .skill-neutral {
    background: var(--sand) !important;
    border-color: var(--tan) !important;
    color: #C8B89A !important;
  }
`

export default function App() {
  return (
    <ThemeProvider>
      <style>{darkModeStyles}</style>
      <BrowserRouter>
        <ScrollToTop />
        <Cursor />
        <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column' }}>
          <Navbar />
          <main style={{ flex:1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/projects/inneed" element={<InNeed />} />
              <Route path="/projects/project2" element={<Project2 />} />
              <Route path="/projects/project3" element={<Project3 />} />
            </Routes>
          </main>
        </div>
        <Analytics />
      </BrowserRouter>
    </ThemeProvider>
  )
}
