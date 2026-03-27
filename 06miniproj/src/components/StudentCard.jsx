function StudentCard({name, className, marks, city, status}){
    return (
        <div className="px-5 py-5 bg-white shadow-lg rounded-xl w-72 hover:scale-105 transition">
            <h2 className="text-xl font-bold">{name}</h2>
            <p className="text-gray-600">Class:{className}</p>
            <p className="text-gray-600">City: {city}</p>
            <p className="text-gray-600">Marks : {marks}%</p>
            
            <span className={`inline-block mt-3 px-3 py-1 rounded-full text-sm ${status==="Active" ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800"}`}>{status}</span>

        </div>

    )
}

export default StudentCard;