import React from 'react'
import { Routes, Route } from "react-router-dom";
import Landing from './Pages/Landing'
import About from './Pages/About'
import Eiacp from './Pages/EIACP'
import Programme from './Pages/Programme'
function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/about" element={<About />} />
      <Route path="/eiacp" element={<Eiacp />} />
      <Route path="/programme" element={<Programme />} />
      {/* <Route path="/kids-corner" element={<KidsCorner />} /> */}
      {/* <Route path="/notifications" element={<Notifications />} /> */}
    </Routes>
  )
}

export default App

