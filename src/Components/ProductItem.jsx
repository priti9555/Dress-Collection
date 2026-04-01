import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom'

const ProductItem = ({ item }) => {
  const { currency } = useContext(ShopContext)

  if (!item) return null

  return (
    <Link className='text-gray-700 cursor-pointer' to={`/product/${item?._id}`}>
      <div className='overflow-hidden'>
        <img
          className='hover:scale-110 transition ease-in-out w-full h-64 object-cover'
          src={Array.isArray(item.image) ? item.image[0] : item.image}
          alt={item.name}
        />
      </div>

      <p className='pt-3 pb-1 text-sm'>{item.name}</p>
      <p className='text-sm font-medium'>{currency}{item.price}</p>
    </Link>
  )
}

export default ProductItem