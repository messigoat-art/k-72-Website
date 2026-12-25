import React from 'react'
import { Route, Routes } from 'react-router-dom';
import Home from './pages/home'
import Agence from './pages/agence';
import Projects from './pages/projects';
import FullScreenNav from './components/navigation/fullScreenNav';


const App = () => {
  return (
    <div className='text-white'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/agence' element={<Agence />} />
        <Route path='/projects' element={<Projects />} />
        <Route path='/menu' element={<FullScreenNav />} />
      </Routes>
    </div>
  )
}

export default App
