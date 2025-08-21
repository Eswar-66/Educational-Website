import React from 'react'
import './Courses.css'

const Courses = () => {
   const Engcourse= [
        "AI & Data Science",
        "Chemical Engineering",
        "Computer Engineering",
        "Computer Sciences & Engineering (AI)",
        "Computer Science and Engineering (AI & ML)",
        "Civil Engineering",
        "Computer Engineering (Software Engineering)",
        "Computer Science and Engineering (Data Science)",
        "Computer Science and Engineering (Internet of Things and Cyber Security Including Block Chain Technology)",
        "Electronics and Telecommunication Engineering",
        "Engineering Sciences and Humanities",
        "Information Technology",
        "Instrumentation Engineering",
        "Mechanical Engineering"
    ];
    
  return(
    <div className="courses-container">
        {Engcourse.map((course, index) => (
            <div className="course-box" key={index}>
            {course}
            </div>
        ))}
        </div>
  )
}


export default Courses

