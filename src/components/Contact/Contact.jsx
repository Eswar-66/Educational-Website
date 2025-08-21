import React from 'react'
import './Contact.css'
import message from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "e8850594-19e2-4b25-9845-6b200c026670");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      setTimeout(()=>{
        setResult("")
      },3000)
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className='contact'>
      <div className="contact-col">
        <h3>Send us a message <img src={message} alt="" /></h3>
        <p>
        Feel free to reach out through contact form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our university community.
        </p>
        <ul>
          <li><img src={mail_icon} alt="" className='img-icon'/>Contact@Educadium.dev</li>
          <li><img src={phone_icon} alt="" className='img-icon'/>+1 123-456-7890</li>
          <li><img src={location_icon} alt="" className='img-icon'/>Sector 8, Raj Nagar Extension, Ghaziabad,<br/> Chennai – 601017, India</li>
        </ul>
      </div>
      
      <div className='contact-col'>
        <form onSubmit={onSubmit}>
          <label>Your Name</label>
          <input type="text" name="name" placeholder='Enter your Name' required/>

          <label>Phone Number</label>
          <input type="tel" name="phone" placeholder='Enter your Mobile Number' required/>

          <label>Your Email</label>
          <input type="email" name="email" placeholder='Enter your Email-id' required/>

          <label>Write your message here</label>
          <textarea  name="message" rows="6" placeholder='Enter your message' required/>

          <button type='submit' className='btn dark-btn'>Submit now <img src={white_arrow} alt="" /></button>
        </form>

        <span>{result}</span>

      </div>

    </div>
  )
}

export default Contact