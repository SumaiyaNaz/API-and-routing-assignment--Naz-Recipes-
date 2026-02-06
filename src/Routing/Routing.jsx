import React from 'react'
import { BrowserRouter , Routes , Route } from 'react-router-dom'
import Navbar from '../Components/Navbar'
import Home from '../Pages/Home'
import About from '../Pages/About'
import Contact from '../Pages/Contact'
import Recipes from '../Pages/Recipes'
import Details from '../Pages/Details'

const Routing = () => {
  return (
    <BrowserRouter>
    <Routes>
    <Route path='/' element={<Navbar><Home /></Navbar>}/>
    <Route path='/about' element={<Navbar><About /></Navbar>}/>
    <Route path='/contact' element={<Navbar><Contact /></Navbar>}/>
    <Route path='/recipes' element={<Navbar><Recipes /></Navbar>}/>
    <Route path='/details/:id' element={<Navbar><Details /></Navbar>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default Routing