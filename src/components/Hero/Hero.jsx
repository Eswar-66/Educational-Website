import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero container'>
        <div className="hero-text">
          <h1>Educating the Minds That Shape Tomorrow.</h1>
          <p>Our mission is to cultivate forward-thinking educators by equipping them with the critical knowledge, practical skills, and transformative experiences needed to lead and inspire the future of education.</p>
          <button className='btn'>Explore more <img src={dark_arrow} alt="" /></button>
        </div>
    </div>
  )
}

export default Hero