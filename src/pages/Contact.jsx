import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div>
      <div className='contact-page-section'>
        <Title text1={'CONTACT'} text2={'US'} />
      </div>

      <div className='contact-us'>
        <img className='contact-img' src={assets.contact_img} alt="" />
        <div className='contact-us-section'>
          <p className='our-store-text'>Our Store</p>
          <p className='contact-address'>Igwuruta, Off Airport Road <br />Port Harcourt, Nigeria.</p>
          <p className='contact-tel'>Tel: +234-906-555-2434 <br /> Email: admin@dagadgets.com</p>
          <p className='contact-careers'>Careers at Dagadgets</p>
          <p className='contact-address'>Learn more about our teams and job openings</p>
          <button className='contact-explore-btn'>Explore Jobs</button>
        </div>
      </div>
    </div>
  )
}

export default Contact
