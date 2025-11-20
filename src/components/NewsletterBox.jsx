import React from 'react'

const NewsletterBox = () => {
    const onSubmitHandler = (event) => {
        event.preventDefault()
    }
  return (
    <div className='newsletter-container'>
      <p className='newsletter-inner-text'>Subscribe Now & Get 20% Off</p>
      <p className='newsletter-inner-text2'>Don't miss out — be the first to know about new arrivals and discounts!</p>
      <form onSubmit={onSubmitHandler} className='newsletter-form'>
        <input className='newsletter-email-input' type="email" placeholder='Enter your email' required />
        <button className='newsletter-submit-button' type='submit'>SUBSCRIBE</button>
      </form>
    </div>
  )
}

export default NewsletterBox
