function SearchBar(){
    function handleSearch(e){
        console.log("Searching:",  e.target.value);
    }

    return (
        <input 
        type="text" 
        className="border p-2 w-64 rounded"
        placeholder="Search jobs..."
        onChange={handleSearch}
        />
    )
}

export default SearchBar;