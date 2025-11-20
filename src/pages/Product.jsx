import React, { useState, useContext, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import RelatedProducts from '../components/RelatedProducts'

const Product = () => {

  const { productId } = useParams()
  const { products, currency, addToCart } = useContext(ShopContext)
  const [productData, setProductData] = useState(false)
  const [image, setImage] = useState("")

  const fetchProductData = async () => {

    products.map((item) => {
      if (item._id === productId) {
        setProductData(item)
        setImage(item.image[0])
        console.log(item)
        return null;
      }
    })
  }

  useEffect(() => {
    fetchProductData()
  },[productData])

  return productData ? (

      <div className='product-container'>
        {/* Product Data */}
        <div className='product-flex'>
          {/* Product Images */}
          <div className='product-images'>
            <div className='product-inner'>
              {
                productData.image.map((item, index) => (
                  <img onClick={() => setImage(item)} src={item} key={index} className='product-data-image' alt="" />
                ))
              }
            </div>
            <div className='product-inner-img'>
              <img className='inner-image' src={image} alt="" />
            </div>
          </div>

          {/* Product Info */}
          <div className='product-inner-info'>
            <h1 className='product-inner-header'>{productData.name}</h1> 
            <div className='product-inner-info2'>
              <img src={assets.star_icon} alt="" className="info-images" />
              <img src={assets.star_icon} alt="" className="info-images" />
              <img src={assets.star_icon} alt="" className="info-images" />
              <img src={assets.star_icon} alt="" className="info-images" />
              <img src={assets.star_dull_icon} alt="" className="info-images" />
              <p className='ratings-number'>(122)</p>
            </div>
            <p className='price-inner-info' >{currency}{productData.price}</p>
            <p className='inner-product-decription'>{productData.description}</p>
            <button onClick={() => addToCart(productData._id)} className='add-to-cart-btn'>ADD TO CART</button>
            <hr className='hr-bottom-line' />
            <div className='policy-text'>
              <p>100% Original Product.</p>
              <p>Cash on delivery is available on this product.</p>
              <p>Easy return and exchange policy within 7 days.</p>
            </div>
          </div>
        </div>
         {/* Description & Rating Section */}
          <div className='descrp-rating-section'>
            <div className='descrp-rating-inner'>
              <b className='description-text'>Description</b>
              <p className='reviews-text'>Reviews 122</p>
            </div>
            <div className='description-inner-text'>
              <p>This premium electronic device is designed to deliver exceptional performance, durability, and everyday convenience. 
                Built with high-quality materials and modern technology, it offers a smooth and efficient user experience whether you're working, streaming, gaming, or staying connected on the go. 
                With a sleek design and reliable functionality, it is the perfect choice for users who value both style and performance. Engineered for long-lasting use and optimized for comfort and ease, 
                this gadget is ideal for personal, professional, and entertainment needs. A dependable companion that adapts effortlessly to your lifestyle</p>
              <p>This gadget is designed to deliver a smooth, powerful, and reliable performance for everyday use. Built with high-quality components and modern features, it offers the perfect balance of durability, functionality, and convenience. Whether you're working, studying, gaming, 
                or simply enjoying entertainment, this device provides fast processing, clear visuals, and an overall seamless user experience. With a sleek, stylish design and user-friendly interface, it fits perfectly into any lifestyle. Ideal for tech enthusiasts, professionals, 
                and casual users alike, this product ensures long-lasting value and consistent performance you can trust</p>
            </div>
          </div>

          {/* display related products */}

          <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
      </div>
  ) : <div className='product-data-else'></div>
}

export default Product
