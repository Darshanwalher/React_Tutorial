import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Products from './Pages/Products'
import Navbar from './Pages/Navbar'
import Men from './Pages/Men'
import RandomAbout from './Pages/RandomAbout'
import Courses from './Pages/Courses'
import Anycourse from './Pages/Anycourse'
import CourseDetailed from './Pages/CourseDetailed'
import NotFound from './Pages/NotFound'
import Kodr from './Pages/Kodr'
import Kodex from './Pages/Kodex'
import Footer from './Pages/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/courses' element={<Courses />}>
          <Route path='/courses/kodr' element={<Kodr/>} />
          <Route path='/courses/kodex' element={<Kodex />}/>
        </Route>

      </Routes>
      <Footer/>
    </div>
  )
}

export default App
