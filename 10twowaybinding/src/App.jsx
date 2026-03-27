import React from 'react'

const App = () => {
  const submitHandler=()=>{
    console.log("hello Everyone")
  }

  return (
    <div>
      <form onSubmit={submitHandler}>
        <input type="text"
        placeholder='Enter your Name' />
      </form>
      <button>Submit</button>
    </div>
  )
}

export default App
