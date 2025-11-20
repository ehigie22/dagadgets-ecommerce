import React from 'react'
import { assets } from '../assets/assets'

const OurPolicy = () => {
  return (
    <div className='ourpolicy-section'>

     <div>
        <img src={assets.exchange_icon} className='exchange-icon' alt='' />
        <p className='easy-exchange-text'>Easy Exchange Policy</p>
        <p className='offer-text'>We offer hassle free exchange policy</p>
     </div>

     <div>
        <img src={assets.quality_icon} className='exchange-icon' alt='' />
        <p className='easy-exchange-text'>7 Days Return Policy</p>
        <p className='offer-text'>We provide 7 days free return policy </p>
     </div>
     <div>
        <img src={assets.support_img} className='exchange-icon' alt='' />
        <p className='easy-exchange-text'>Best Customer Support </p>
        <p className='offer-text'>We provide 24/7 customer support</p>
     </div>
    </div>
  )
}

export default OurPolicy
