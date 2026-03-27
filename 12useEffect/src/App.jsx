import React, { use } from 'react'
import { useState, useEffect } from 'react'
const App = () => {
  const [users, setUsers]=useState([]);

  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res=>res.json())
      .then(data=>setUsers(data));  
  }, []);


return (
 <div className='min-h-screen bg-gray-100 p-10'>
  <h1 className='text-2xl font-bold mb-6 text-center'>User List</h1>

  <div className='grid grid-cols-3 gap-6'>
    {users.map(user=>(
      <div 
        key={user.id}
        className='bg-white p-4 rounded shadow'     
      >
        <h1 className='text-2xl font-bold mb-6 text-center'>{user.name}</h1>

        <p className='text-gray-600'>{user.email}</p>

        <p className="text-sm text-gray-500">{user.company.name}</p>

      </div>
    ))}

  </div>
 </div>
)
}
export default App
