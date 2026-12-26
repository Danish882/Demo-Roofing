import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Progress from './components/Progress'
import Gate from './components/Gate'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import ServicesPage from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import ScrollTop from './components/ScrollTop'
import Contact from './pages/Contact'
export default function App() {
  return (
    <BrowserRouter>
      <ScrollTop />
      <div className="bg-night font-body text-white">
        <Gate />
        <Progress />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
