import React from 'react'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Gallery from './pages/Gallery'

const App = () => {
  return (
    <Routes>
    <Route path='/' element={<Home/>} />
    <Route path='/gallery' element={<Gallery/>}/>
    </Routes>
  )
}

export default App