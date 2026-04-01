


import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../Components/Title'
import ProductItem from '../Components/ProductItem'
import { products } from "../assets/frontend_assets/assets.js"

const Collection = () => {
  const { search, showSearch } = useContext(ShopContext)

  const [showFilter, setShowFilter] = useState(false)
  const [filterProducts, setFilterProducts] = useState([])
  const [category, setCategory] = useState([])
  const [subCategory, setSubCategory] = useState([])
  const [sortType, setSortType] = useState('relevant')

  // toggle category
  const toggleCategory = (e) => {
    const value = e.target.value
    setCategory(prev =>
      prev.includes(value)
        ? prev.filter(item => item !== value)
        : [...prev, value]
    )
  }

  // toggle subcategory
  const toggleSubCategory = (e) => {
    const value = e.target.value
    setSubCategory(prev =>
      prev.includes(value)
        ? prev.filter(item => item !== value)
        : [...prev, value]
    )
  }

  // filter + sort
  const applyFilterAndSort = () => {
    let productCopy = [...products]

    if (showSearch && search) {
      productCopy = productCopy.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
      )
    }

    // category filter
    if (category.length > 0) {
      productCopy = productCopy.filter(item =>
        category.includes(item.category)
      )
    }

    // subcategory filter
    if (subCategory.length > 0) {
      productCopy = productCopy.filter(item =>
        subCategory.includes(item.subCategory)
      )
    }

    // sorting
    if (sortType === 'low-high') {
      productCopy.sort((a, b) => a.price - b.price)
    } else if (sortType === 'high-low') {
      productCopy.sort((a, b) => b.price - a.price)
    }

    setFilterProducts(productCopy)
  }

  useEffect(() => {
    applyFilterAndSort()
  }, [category, subCategory, sortType, search, showSearch])

  useEffect(() => {
    setFilterProducts(products)
  }, [])

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      {/* Sidebar */}
      <div className='min-w-60'>
        <p
          onClick={() => setShowFilter(!showFilter)}
          className='my-2 text-xl cursor-pointer'
        >
          FILTERS
        </p>

        {/* Category */}
        <div className={`border pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>

          <label className='flex gap-2'>
            <input type='checkbox' value='Men' onChange={toggleCategory} /> Men
          </label>
          <label className='flex gap-2'>
            <input type='checkbox' value='Women' onChange={toggleCategory} /> Women
          </label>
          <label className='flex gap-2'>
            <input type='checkbox' value='Kids' onChange={toggleCategory} /> Kids
          </label>
        </div>

        {/* Type */}
        <div className={`border pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>TYPE</p>

          <label className='flex gap-2'>
            <input type='checkbox' value='Topwear' onChange={toggleSubCategory} /> Topwear
          </label>
          <label className='flex gap-2'>
            <input type='checkbox' value='Bottomwear' onChange={toggleSubCategory} /> Bottomwear
          </label>
          <label className='flex gap-2'>
            <input type='checkbox' value='Winterwear' onChange={toggleSubCategory} /> Winterwear
          </label>
        </div>
      </div>

      {/* Products */}
      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1='ALL' text2='COLLECTION' />

          <select
            className='border-2 border-gray-300 text-sm px-2'
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value='relevant'>Sort by: Relevant</option>
            <option value='low-high'>Sort by: Low to High</option>
            <option value='high-low'>Sort by: High to Low</option>
          </select>
        </div>

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {filterProducts.map((item) => (
            <ProductItem key={item._id} item={item} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Collection