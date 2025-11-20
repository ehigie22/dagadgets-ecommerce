import React, { useContext, useEffect, useState } from 'react'
import Title from '../components/Title'
import { ShopContext } from '../context/ShopContext'
import {assets} from  '../assets/assets'
import ProductItem from '../components/ProductItem'


const Gadgets = () => {

  const { products, search, showSearch } = useContext(ShopContext)
  const [showFilter, setShowFilter] = useState(false)
  const [filterProducts, setFilterProducts] = useState([])
  const [category, setCategory] = useState([])
  const [subCategory, setSubCategory] = useState([])
  const [sortType, setSortType] = useState('relevant')

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value))
    }
    else {
      setCategory(prev => [...prev, e.target.value])
    }
  }

  const toggleSubCategory = (e) => {
    if(subCategory.includes(e.target.value)){
      setSubCategory(prev => prev.filter(item => item !== e.target.value))
    } 
    else {
      setSubCategory(prev => [...prev, e.target.value])
    }
  }

  const applyFilter = () => {
    let productsCopy = products.slice()

    if (showSearch && search) {
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
  }

    if (category.length > 0){
      productsCopy = productsCopy.filter(item => category.includes(item.category))
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory))
    }
    setFilterProducts(productsCopy)
  }

  const sortProduct = () => {
    let fpCopy = filterProducts.slice()

    switch (sortType) {
      case 'low-high':
        setFilterProducts(fpCopy.sort((a, b) => (a.price - b.price)))
        break;

        case 'high-low':
          setFilterProducts(fpCopy.sort((a, b) => (b.price - a.price)))
          break;

          default:
            applyFilter()
            break;
    }
  }

  useEffect(() => {
    applyFilter()
  }, [category, subCategory, search, showSearch])

  useEffect(() => {
    sortProduct()
  }, [sortType])

  return (
    <div className='gadgets-section'>

      {/* filter options */}

      <div className='filter-section'>
        <p onClick={() => setShowFilter(!showFilter)} className='filter-text'>FILTERS
          <img className={`filter-icon ${showFilter ? 'rotate' : '' }`} src={assets.dropdown_icon} alt="" />
        </p>
        {/* category filter */}
        <div className={`filter-box ${showFilter ? 'show' : 'hidden'}`}>
          <p className='category-text'>CATEGORIES</p>
          <div className='category-inner'>
            <p className='category-inner-2'>
              <input type="checkbox" value={'Smartphones'} onChange={toggleCategory}/> Smartphones
            </p>
             <p className='category-inner-2'>
              <input type="checkbox" value={'Laptops'} onChange={toggleCategory}/> Laptops
            </p>
             <p className='category-inner-2'>
              <input type="checkbox" value={'Headphones'} onChange={toggleCategory}/> Headphones
            </p>
          </div>
        </div>
        {/* SubCategory Filter */}
                <div className={`filter-box ${showFilter ? 'show' : 'hidden'}`}>
          <p className='category-text'>TYPE</p>
          <div className='category-inner'>
            <p className='category-inner-2'>
              <input type="checkbox" value={'Iphone'} onChange={toggleSubCategory}/> Iphone
            </p>
             <p className='category-inner-2'>
              <input type="checkbox" value={'MacBook'} onChange={toggleSubCategory}/> MacBook
            </p>
             <p className='category-inner-2'>
              <input type="checkbox" value={'Dell'} onChange={toggleSubCategory}/> Dell
            </p>
             <p className='category-inner-2'>
              <input type="checkbox" value={'Wireless & Bluetooth'} onChange={toggleSubCategory}/> Headsets
            </p>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className='right-sorting-dropdown'>
        <div className='inner-sort'>
          <Title text1={'ALL'} text2={'GADGETS'}  />
          {/* Product Sort */}
          <select onChange={(e) => setSortType(e.target.value)} className='product-sort'>
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        {/* Map Products */}
        <div className='map-products'>
          {
            filterProducts.map((item, index) => (
              <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image} />
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default Gadgets

