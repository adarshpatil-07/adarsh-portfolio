
import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import AllProjects from './pages/AllProjects'
import ContactPage from './pages/ContactPage'
import SiteLayout from './components/layout/SiteLayout'

function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<AllProjects />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>
    </Routes>
  )
}

export default App
