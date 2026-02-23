import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import About from './components/About'
import Contact from './components/Contact'
import Home from './components/home'
import Services from './components/Services'

function App() {
  return (
    <BrowserRouter>

      <div className='header'>
        <h2>Welcome Dhanashri</h2>
        <div className='links'>
          <a href='/home'>Home</a>
          <a href='/course'>My Course</a>
          <a href='/profile'>My Profile</a>
          <a href='/class'>My Class</a>
        </div>
      </div>

      <div className='router'>
        <Routes>
          <Route path='/home' element={<Home />} />
          <Route path='/course' element={<About />} />
          <Route path='/profile' element={<Contact />} />
          <Route path='/class' element={<Services />} />
        </Routes>
      </div>

    </BrowserRouter>
  )
}

export default App