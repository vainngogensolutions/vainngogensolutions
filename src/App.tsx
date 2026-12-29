import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import AI from './pages/AI'
import Careers from './pages/Careers'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Industries from './pages/Industries'
import NotFound from './pages/NotFound'
import Privacy from './pages/Privacy'
import Services from './pages/Services'
import Technology from './pages/Technology'
import Terms from './pages/Terms'
import Work from './pages/Work'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about-us" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="ai-solutions" element={<AI />} />
        <Route path="industries" element={<Industries />} />
        <Route path="our-work" element={<Work />} />
        <Route path="careers" element={<Careers />} />
        <Route path="technology" element={<Technology />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
