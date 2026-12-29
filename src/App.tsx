
import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import AllProjects from './pages/AllProjects'
import ContactPage from './pages/ContactPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<AllProjects />} />
      <Route path="/contact" element={<ContactPage />} />
    </Routes>
  )
}

export default App
