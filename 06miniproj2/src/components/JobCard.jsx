function JobCard({title, company, salary, location, type}){
    return (
    <div className="bg-white shadow-lg rounded-xl p-6 w-80 hover:scale-105 transition">
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="text-gray-600">{company}</p>

        <p className="mt-2">{location}</p>
        <p>{salary}</p>

        <span className={`inline-block mt-3 px-3 py-1 rounded-full text-sm ${type==="Remote" ? "bg-green-200 text-green-800" : "bg-blue-200 text-blue-800"}`}>
            {type}
        </span>

        <button className="mt-4 w-full bg-black text-white py-2 hover:bg-gray-800">
            Apply Now
        </button>

    </div>
    );
}

export default JobCard;