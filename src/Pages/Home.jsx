import React from 'react'
import Hero from '../Components/Hero'
import TechStack from '../Components/TechStack'
import About from '../Components/About'
import Solutions from '../Components/Solutions'
import Services from '../Components/Services'
import Team from '../Components/Team'
import Contact from '../Components/Contact'
import Reviews from '../Components/Reviews'

const Home = () => {
  return (
    <div>
        <Hero/>
        <About/>
        <TechStack/>
        <Solutions/>
        <Services/>
        <Reviews/>
        <Team/>
        <Contact/>
        
    </div>
  )
}

export default Home