import React, { useEffect, useState } from 'react'
import './Navbar.css'
import logo1 from '../../assets/logo2.png'
import { Link } from 'react-scroll';
import menu_icon from '../../assets/menu-icon.png'


const Navbar = () => {
  const [sticky,setSticky]=useState(false);

  useEffect(()=>{
    // window.addEventListener('scroll',()=>{
    //   window.scrollY >50 ? setSticky(true) : setSticky(false);
    //   console.log(window.scrollY)
    // })
 
    const handleScroll = () => {
      setSticky(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  },[])

    const [mobileMenu,setMobileMenu]=useState(false)
    const toogleMenu=()=>{
        mobileMenu ?setMobileMenu(false):setMobileMenu(true);
   }

  return (
    <nav className={` ${sticky? 'container dark-nav': 'container'}`}>
      <img src={logo1} alt=""  className='logo' />
      <ul className={mobileMenu ? '':'hide-mobile-menu'}>
        <li><Link to='hero' smooth={true} offset={0} duration={500}>Home</Link></li>
        <li><Link to='program' smooth={true} offset={-260} duration={500}>Program</Link></li>
        <li><Link to='about' smooth={true} offset={-150} duration={500}>About us</Link></li>
        <li><Link to='campus' smooth={true} offset={-260} duration={500}>Campus</Link></li>
        <li><Link to='testimonials' smooth={true} offset={-260} duration={500}>Testimonials</Link></li>
        <li><Link  to='contact' smooth={true} offset={-240} duration={500} className='btn'>Contact us</Link></li>
      </ul>
      <img src={menu_icon} alt="" className='menu-icon' onClick={toogleMenu}/>
    </nav>
  )
}

export default Navbar