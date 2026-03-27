import React, { useState } from 'react'
import Header from './components/Header'
import ProductList from './components/ProductList'
import Cart from './components/Cart'

const App = () => {
  
  const [cartItems, setCartItems]= useState([]);

  const addToCartHandler=(product)=>{
    setCartItems((prevItems)=> [...prevItems, product]);

  };

  const removeFromCartHandler=(index) =>{
    setCartItems((prevItems)=> 
    prevItems.filter((_, i)=> i!==index))
  }


  return (
    <div className='min-h-screen bg-gray-100 p-6'>
      <Header/>
      <ProductList onAddToCart={addToCartHandler}/>
      <Cart items={cartItems} onRemove={removeFromCartHandler}/>
    </div>
  )
}

export default App
