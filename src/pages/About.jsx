import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='about-section'>
        <Title text1={'ABOUT'} text2={'US'} /> 
      </div>

      <div className='about-inner'>
        <img className='about-img' src={assets.about_img} alt="" />
        <div className='about-texts-section'>
          <p>Welcome to Dagadgets, your ultimate destination for the latest and most innovative tech products. From cutting-edge wireless headphones to smart home devices,
             we carefully curate gadgets that make your life easier, more connected, and undeniably stylish. Our goal is to provide you with products that combine quality, 
             performance, and affordability, so you can enjoy the very best technology without breaking the bank.</p>
          <p>At Dagadgets, we believe that shopping for tech should be simple and fun. That's why we offer detailed product descriptions, 
            honest reviews, and fast, reliable delivery, ensuring you always make informed choices. Whether you're a tech enthusiast, a professional, or simply looking for the perfect gift, 
            our collection has something to spark your curiosity and enhance your everyday life. </p>
             <b>Our Mission</b>
             <p>At Dagadgets, our mission is to bring the latest and most innovative technology to everyone, making life smarter, easier, and more connected. 
              We strive to provide high-quality gadgets, exceptional service, and a seamless shopping experience that keeps our customers ahead in the world of tech.</p>
        </div>
      </div>
      <div className='about-section2'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='about-section2-inner'>
        <div className="about-quality-assurance">
          <b>Quality Assurance:</b>
          <p  className='about-explanation-text'>At Dagadgets, we prioritize quality above all else. Every product in our store is carefully selected and tested to ensure it meets the highest standards of performance, durability, and safety. 
            From trusted brands to innovative new tech, we make sure that what you buy works flawlessly and delivers the experience you expect.</p>
        </div>
          <div className="about-quality-assurance">
          <b>Convenience:</b>
          <p className='about-explanation-text'>We make shopping worry-free with easy returns and responsive customer support. Any questions or concerns are handled promptly, giving you peace of mind with every purchase.</p>
        </div>
        <div className="about-quality-assurance">
          <b>Exceptional Customer Service:</b>
          <p className='about-explanation-text'>We believe shopping for tech should be smooth and enjoyable. That's why our customer service is dedicated to guiding you through your journey, from selecting the right gadgets to post-purchase support.</p>
        </div>
      </div>
      <NewsletterBox />
    </div>
  )
}

export default About
