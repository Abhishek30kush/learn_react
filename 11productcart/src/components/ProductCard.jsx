import React from 'react'

const ProductCard = ({product, onAddToCart}) => {
  return (
    <div className="bg-white p-4 rounded shadow hover:scale-105 transition">
        <h2 className='text-lg font-semibold '>{product.name}</h2>
        <p className='text-gray-600'>Rs.{product.price} </p>
        <button onClick={()=> onAddToCart(product)}
            className='mt-3 bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600'>
            Add to Cart
        </button>
    </div>
  )
}

export default ProductCard
