import React from 'react'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Gallery from './pages/Gallery'
import Registration from './pages/Registration'

const App = () => {
  return (
    <Routes>
    <Route path='/' element={<Home/>} />
    <Route path='/gallery' element={<Gallery/>}/>
    <Route path='/registration' element={<Registration/>}/>
    </Routes>
  )
}

export default App