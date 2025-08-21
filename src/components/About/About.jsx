import React from 'react'
import './About.css'
import about_img from '../../assets/about.png';
import play_icon from '../../assets/play-icon.png'

const About = () => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about_img} alt=""  className='about-img'/>
        <img src={play_icon} alt="" className='play-icon' />
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Inspiring Excellence. Empowering Educators.</h2>
        <p>At our university, we are committed to shaping the future of education by cultivating passionate, skilled, and forward-thinking professionals. Our holistic programs blend academic rigor with real-world application, ensuring students graduate with the confidence and competence to lead in diverse educational settings.</p>
        <p>Through innovative teaching methods, collaborative learning environments, and dedicated faculty mentorship, we create a space where future educators thrive. Whether your goal is to teach, lead, counsel, or innovate, our university provides the tools, support, and inspiration to turn your ambitions into impactful careers in education.</p>
      </div>
    </div>
  )
}

export default About