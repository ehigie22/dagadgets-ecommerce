import React from 'react'

const Footer = () => {
  return (
    <div>
      <div className='footer-section'>

        <div>
            <h1 className='my-logo'>║🛒 DaGadgets║</h1>
            <p className='footer-inner-text'>At Dagadget, we're passionate about bringing you the latest and most innovative gadgets that make life easier, smarter, and more fun. From cutting-edge tech to everyday essentials, we carefully select products that enhance your digital lifestyle</p>
        </div>
          <div>
            <p className='company-text'>COMPANY</p>
            <ul className='footer-list'>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivery</li>
                <li>Privacy</li>
            </ul>
         </div>

         <div>
            <p className='company-text'>GET IN TOUCH</p>
            <ul className='footer-list'>
              <li>+234-906-745-6209</li>
              <li>contact@dagadgets.com</li>
            </ul>
         </div>
         
      </div>

      <div>
        <hr />
        <p className='copyright-text'>Copyright 2025@ dagadgets.com - All Right Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
