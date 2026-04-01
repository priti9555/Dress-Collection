
import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../Components/Title'
import { assets } from '../assets/frontend_assets/assets'
import CartTotal from '../Components/CartTotal'

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate } = useContext(ShopContext)

  const [cartData, setCartData] = useState([])

  useEffect(() => {
    const tempData = []

    for (const itemId in cartItems) {
      for (const size in cartItems[itemId]) {
        if (cartItems[itemId][size] > 0) {
          tempData.push({
            _id: itemId,
            size: size,
            quantity: cartItems[itemId][size]
          })
        }
      }
    }

    setCartData(tempData)
  }, [cartItems])

  return (
    <div className='border-t pt-14'>
      <div className='text-2xl mb-3'>
        <Title text1={'YOUR'} text2={'CART'} />
      </div>

      <div>
        {cartData.map((item, index) => {
          const productData = products.find((product) => product._id === item._id)

          if (!productData) return null

          return (
            <div
              key={index}
              className='py-4 border-t border-b text-gray-700 flex items-center justify-between'
            >
              {/* Left Side */}
              <div className='flex items-center gap-6'>
                <img
                  className='w-20 sm:w-24 object-cover'
                  src={Array.isArray(productData.image) ? productData.image[0] : productData.image}
                  alt={productData.name}
                />

                <div>
                  <p className='text-sm sm:text-lg font-medium'>{productData.name}</p>

                  <div className='flex items-center gap-5 mt-2'>
                    <p className='text-sm sm:text-base'>
                      {currency}{productData.price}
                    </p>

                    <p className='px-2 sm:px-3 sm:py-1 border bg-slate-50 text-sm'>
                      {item.size}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side */}
              <div className='flex items-center gap-6 sm:gap-8'>
                <input
                  onChange={(e) =>
                    e.target.value === '' || e.target.value === '0'
                      ? null
                      : updateQuantity(item._id, item.size, Number(e.target.value))
                  }
                  className='border rounded w-14 sm:w-20 px-2 py-1 text-center outline-none'
                  type='number'
                  min={1}
                  value={item.quantity}
                />

                <img
                  onClick={() => updateQuantity(item._id, item.size, 0)}
                  className='w-4 sm:w-5 cursor-pointer hover:opacity-70 transition'
                  src={assets.bin_icon}
                  alt='delete'
                />
              </div>
            </div>
          )
        })
        }
      </div>

      <div className='flex justify-end my-20'>
        <div className='w-full sm:w-[450px]'>
          <CartTotal />
          <div className='w-full text-end'>
            <button onClick={()=>navigate('/placeOrder')} className='bg-black text-white text-sm my-8 px-8 py-3'>PROCEED TO CHECKOUT</button>

          </div>
          </div>
      </div>
    </div>
  )
}

export default Cart