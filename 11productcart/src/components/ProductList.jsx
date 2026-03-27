import React from 'react'
import ProductCard from './ProductCard'
const PRODUCTS=[
    {id:1, name: "Keyboard", price:1500},
    {id:2, name: "Mouse", price:800},
    {id:3, name: "Headphone", price:2000},
    {id:4, name: "Monitor", price:23000}
]

const ProductList = ({onAddToCart}) => {
  return (
    <div className='grid md:grid-cols-4 gap-4 mb-8'>
        {PRODUCTS.map((product)=>(
            <ProductCard 
            key={product.id}
            product={product}
            onAddToCart={onAddToCart} />
        ))}
      
    </div>
  )
}

export default ProductList
