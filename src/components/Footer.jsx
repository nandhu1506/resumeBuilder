import React from 'react'
import { FaFacebook, FaInstagram, FaPhone, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa'
import { IoIosMail } from 'react-icons/io'

function Footer() {
  return (
    <div style={{height:'400px',backgroundColor:'purple'}} className='d-flex justify-content-center align-items-center p-5 text-light flex-column'>
        <h3>Contact Us</h3>
        <h5 className='me-1'><IoIosMail/>resumebuilder@gmail.com</h5>
        <h5 className='me-1'><FaPhoneAlt/> 9893772923</h5>
        <h4>Connect With Us</h4>
        <div className='justify-content-center mt-2 fs-4'>
            <FaWhatsapp className='me-1'/>
            <FaFacebook className='me-1'/>
            <FaInstagram className='me-1'/>
            
        </div>
        <p>Designed and build with React</p>
    </div>
  )
}

export default Footer