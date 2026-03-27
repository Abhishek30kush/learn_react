import Header from "./components/header"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import Card from "./components/Card"

function App() {
  return (
    <>  
      <Navbar />
      
      <div className="min-h-screen bg-gray-100 flex gap-6 justify-center items-center">
      <Card />
      <Card />
      <Card />
   
      </div>
      
      <Footer />
   
    
    </>
  )
}

export default App
