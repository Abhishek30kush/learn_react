import { useState } from "react"

const App = () => {
 
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  
  return (
    <div className="h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center w-80">
        <h1 className="text-2xl font-bold mb-4"> YouTube Reaction System</h1>

        <p className="text-xl font-bold mb-4">{likes}</p>
        <p className="text-xl font-bold mb-4">{dislikes}</p>

        <div className="flex justify-around mt-4">
          <button
          onClick={()=>setLikes(likes+1)}
          className="bg-green-500 text-white px-4 py-2 rounded"
          >Like</button>

          <button
          onClick={()=>setDislikes(dislikes+1)}
          className="bg-red-500 text-white px-4 py-2 rounded"
          >Dislike</button>
        </div>


      </div>

    </div>
  );
}

export default App;
