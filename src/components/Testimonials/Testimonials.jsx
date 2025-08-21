import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.jpg'
import user_2 from '../../assets/user-2.jpg'
import user_3 from '../../assets/user-3.jpg'
import user_4 from '../../assets/user-4.jpg'

const Testimonials = () => {

  const slider=useRef();
  let tx=0;
  
   
  const slideForward=()=>{
      if(tx > -50){
         tx -= 25   
      }
      slider.current.style.transform=`translateX(${tx}%)`
    }

    const slideBackward=()=>{
      if(tx < 0){
        tx +=25   
     }
     slider.current.style.transform=`translateX(${tx}%)`
    }

    const review=[
      {
        key:1,
        image:user_1,
        name:"Ashwin",
        region:"Chennai, India",
        comment:"Enrolling at Educadium has been a life-changing experience. The professors are not only knowledgeable but genuinely invested in our success. I’ve grown academically and personally in ways I never imagined."
      },
      {
        key:2,
        image:user_2,
        name:"Karan",
        region:"Madurai, India",
        comment:"Educadium fosters an environment of growth and innovation. From engaging lectures to hands-on learning opportunities, I’ve felt constantly challenged and supported throughout my journey."
      },
      {
        key:3,
        image:user_3,
        name:"Joseph",
        region:"Coimbatore, India",
        comment:"What sets Educadium apart is the sense of community. I’ve built lasting friendships, connected with inspiring mentors, and always felt like more than just a number."
      },
      {
        key:4,
        image:user_4,
        name:"Sangeetha",
        region:"Chennai, India",
        comment:"The practical experience I’ve gained here is unmatched. Educadium doesn’t just teach theory—it prepares you for the real world. I feel fully equipped for my future career."
      }
    ]
  return (
    <div className='testimonials'>
      <img src={next_icon} alt="" className='next-btn' onClick={slideForward}/>
      <img src={back_icon} alt="" className='back-btn' onClick={slideBackward}/>
      <div className="slider">
        <ul ref={slider}>

          {review.map((review,index)=>{
            return(
              <li key={review.key}>
                <div className="slide">
                  <div className="user-info">
                    <img src={review.image} alt="" />
                    <div>
                      <h3>{review.name}</h3>
                      <span>{review.region}</span>
                    </div>
                  </div>
                  <p>{review.comment}</p>
                </div>
              </li>
            )
          })}
          
          
        </ul>
      </div>
    </div>
  )
}

export default Testimonials