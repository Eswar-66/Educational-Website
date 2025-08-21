import React from 'react'
import './Programs.css'
import program_1 from '../../assets/program-1.jpg'
import program_2 from '../../assets/program-2.jpg'
import program_3 from '../../assets/program-3.jpg'
import program_icon_1 from '../../assets/program-icon-1.png'
import program_icon_2 from '../../assets/program-icon-2.png'
import program_icon_3 from '../../assets/program-icon-3.png'

const Programs = () => {

  const ourPrograms=[
    {
      image:program_1,
      icon:program_icon_1,
      name:"Graduation Degree"
    },
    {
      image:program_2,
      icon:program_icon_2,
      name:"Master Degree"
    },
    {
      image:program_3,
      icon:program_icon_3,
      name:"Post Degree"
    }
  ]
  return (
    <div className='programs' id='program'>

      {ourPrograms.map((program,index)=>{
        return(
          <div key={index} className="program">
            <img src={program.image} alt="" />
            <div className='caption'>
              <img src={program.icon} alt="" />
              <p>{program.name}</p>
            </div>
          </div>
        )
      })}


    </div>
  )
}

export default Programs