# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


<--useEffect ka kaam  --> 

useEffect ka use hota hai side effects ko handle krne ke liye.
side effect ka mtbl: 
API Call
Time
Event listener
Data fetch 
DOM changes

useEffect(()=>{

},[])

useEffect -> React Hook
function -> effect logic
[] -> dependency array

Types of useEffect 
Reach me 3 main use case hain 

case 1: Component Load (mount)
jab component first time render hota hai

useEffect(()={
    console.log("compoents Loaded");
},[])

[]-> sirf 1 baar run hoga




<!-- render page -->
import React, { use } from 'react'
import { useState, useEffect } from 'react'
const App = () => {
  const [count, setCount]=useState(0);

  useEffect(()=>{
    console.log("Every render");
  });

  return (
    <div className='min-h-screen flex justify-center items-center bg-gray-100'>
      <div className='bg-white p-6 rounded shadow w-80 text-center'>
        <h1 className='text-xl font-bold mb-4'>Counter App</h1>

        <p className='text-lg mb-4'>Count:{count}</p>

        <button
          onClick={()=>setCount(count+1)}
          className='bg-blue-600 text-white px-4 py-2 rounded'
        >Increase</button>
      </div>

   
    </div>
  )
}

export default App
