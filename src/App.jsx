import React from 'react'
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CreateNote from './pages/CreateNote'

const App = () => {
  return (
    <div className=' bg-gray-900 h-screen'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/create-note' element={<CreateNote />} />
      </Routes>
    </div>
  )
}

export default App
