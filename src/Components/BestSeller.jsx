import React, { useEffect, useState } from 'react'
import Title from './Title';
import ProductItem from './ProductItem';
import { products } from "../assets/frontend_assets/assets";

const BestSeller = () => {

  const [bestSeller, setBestSeller] = useState([]);

  useEffect(() => {
    if (products && products.length > 0) {

      console.log("All Products:", products);

      // 🔴 IMPORTANT: field name check karo
      const bestProduct = products.filter(
        (item) => item.bestseller === true   
      );

      console.log("Filtered Products:", bestProduct);

      setBestSeller(bestProduct.slice(0, 5));
    }
  }, []);

  return (
    <div className='my-10'>
      <div className='text-center py-8 text-3xl'>
        <Title text1={'BEST'} text2={'SELLERS'} />
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
          Lorem Ipsum is simply dummy text of the printing industry.
        </p>
      </div>

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 gap-y-6'>
        {bestSeller.map((item) => (
          <ProductItem key={item._id} item={item} />
        ))}
      </div>
    </div>
  )
}

export default BestSeller;