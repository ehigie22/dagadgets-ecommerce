import React from 'react'
import { assets } from '../assets/assets'
import { FaCheck } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
  const navigate = useNavigate()
  return (
    <div className='hero-container'>
        {/* Hero left side */}
        <div className='hero-left'>
            <h1 className='hero-heading'>Brand New Electronic Deals</h1>
            <p className='hero-subtext'>
                Shop premium gadgets with top performance, durability and fast delivery.
            </p>
            <div className="hero-badges">
            <span>
                <FaCheck className="badge-icon" />
                <span className="badge-text">Top Brands</span>
            </span>
            <span>
                <FaCheck className="badge-icon" />
                <span className="badge-text">High Quality</span>
            </span>
            <span>
                <FaCheck className="badge-icon" />
                <span className="badge-text">Free Delivery</span>
            </span>
</div>

            <button onClick={() => navigate("/gadgets")} className='hero-btn'>Explore Shop</button>

        </div>
      {/* Hero Right Side */}
      <img src={assets.hero_img} className='right-hero-img' alt='hero-img'/>
    </div>
  )
}

export default Hero
