import React, { useState } from 'react'

const Cart = ({items, onRemove}) => {
    const [discount, setDiscount] = useState("");

    const totalPrice=items.reduce(
        (total, item)=> total+item.price, 0        
    );

    const finalPrice=totalPrice-(discount?(totalPrice * discount)/100 : 0);

  return (
    <div className='bg-white p-6 rounded shadow max-w-xl mx-auto'>
        <h2 className='text-xl font-bold mb-4'>Cart</h2>
        {items.length===0 && (
            <p className='text-gray-500'> No Items in Cart.</p>
        )}

        {items.map((item, index)=>(
            <div
            key={index}
            className='flex justify-between items-center border-b py-2'>
            <span> 
                {item.name}-Rs.{item.price}
            </span>

            <button
                onClick={()=>onRemove(index)}
                className='text-red-500'>
                    Remove
            </button>
            </div>
        ))}

        {items.length>0 && (
            <>
                <div className='mt-4'>
                    <label className='block font-semibold'>Discount(%)</label>

                    <input 
                    type="number"
                    value={discount}
                    onChange={(e)=> setDiscount(e.target.value)}
                    className='w-full border p-2 rounded mt-2'
                    placeholder='Enter discount percentage'/>

                </div>

                <div className='mt-4 font-bold'> 
                    <p>
                        Total : Rs. {totalPrice}
                    </p>
                    <p>Final Price : Rs. {finalPrice}</p>
                </div>
            
            </>
        )}
    </div>
  )
}

export default Cart
