function Card(){ 
    return (
        <div className="bg-white shadow-log rounded-xl p-6 w-72">
            <h2 className="text-xl font-bold mb-2">React</h2>
            <p className="text-gray-600 mb-4">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae, tempora.</p>
            <div className="flex justify-between items-center">
                <span className="text-green-600 font-semibold">Rs.999</span>
                <button className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600">Buy</button>
            </div>
        </div>
    )
}
export default Card;