// import SearchBar from "./components/SearchBar";
function App(){
  function handleMouseMove(e){
    console.log(`X: ${e.clientX}, Y:${e.clientY}`);
  }

  return (
    <>
      <div onMouseMove={handleMouseMove}
     className="h-screen bg-blue-100 flex items-center justify-center">

        Move Your Mouse here

      </div>
   </>
  );
}
export default App;