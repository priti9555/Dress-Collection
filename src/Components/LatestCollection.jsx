
import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';
import { products } from "../assets/frontend_assets/assets";

const LatestCollection = () => {

//  const { products } = useContext(ShopContext);
const [latestProducts, setLatestProducts] = useState([]);

 useEffect(() => {
  if (products && products.length > 0) {
   setLatestProducts(products);
  }
}, [products]);   
 console.log("LatestProducts state:", latestProducts);
 console.log("All Products:", products);
  console.log(latestProducts);

  return (
    <div className="my-10">
      <div className="text-center py-8 text-3xl">
     <Title text1={'LATEST'} text2={'COLLECTIONS'} />

        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>
      </div>

      {/* Rendering Products */}
 <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 gap-y-6'>
       {latestProducts.map((item) => (
        
        
          <ProductItem item={item} />
))}
      </div>
    </div>
  )
}

export default LatestCollection;
