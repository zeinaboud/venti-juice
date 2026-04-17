import React from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Cocktails from './components/Cocktails.jsx'
import About from './components/About.jsx'
import Art from './components/Art.jsx'
import Menu from './components/Menu.jsx'
const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Cocktails />
      <About />
      <Art />
      <Menu/>
    </>
  )
}

export default App
