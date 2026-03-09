import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar  from './components/Navbar.jsx'
import Footer  from './components/Footer.jsx'
import Home    from './pages/Home.jsx'
import Blogs   from './pages/Blogs.jsx'
import Courses from './pages/Courses.jsx'
import Academy from './pages/Academy.jsx'
import Contact from './pages/Contact.jsx'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <Navbar />
      <Routes>
        <Route path="/"        element={<Home />} />
        <Route path="/blogs"   element={<Blogs />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/academy" element={<Academy />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*"        element={<Home />} />
      </Routes>
      <Footer />
    </>
  )
}
