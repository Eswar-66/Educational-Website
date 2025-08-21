import React from 'react'
import './Achiever.css'
import pics from '../../assets/achiever.png';


const Achiever = () => {
  return (
    <div className='ach-container'>
        <div className='ach-img'> 
            <img src={pics} alt="achiever piv" />
        </div>
        <div></div>
        <div className='ach-para'>
            <h2>The Cradle of Visionary Educators</h2>
            <p>Since its establishment in 2001, Educadium has been dedicated to shaping the future of education through academic excellence, innovation, and leadership. With a strong commitment to nurturing skilled and compassionate educators, Educadium has built a reputation as a premier institution for teacher training and educational leadership. A dynamic curriculum, expert faculty, and a student-centric environment empower learners to thrive both personally and professionally. Over the years, Educadium graduates have gone on to influence classrooms, institutions, and education systems across the globe, truly living up to the vision of shaping the minds that shape tomorrow.</p>
        </div>
        
    </div>
  )
}

export default Achiever