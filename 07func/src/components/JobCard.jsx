function JobCard({title, company, salary,location}) {
    function applyJob(){
        console.log("Applied for " + title);
}

    return (
        <div className="bg-white shadow-xl rounded-2xl p-6 w-80 hover:scale-105 transition-all duration-300">
            <h2 className="text-xl font-bold text-gray-800">{title}</h2>
            <p className="text-gray-500">{company}</p>

        <div className="mt-3 text-sm text-gray-600">
            <p>{location}</p>
            <p>{salary}</p>
        </div>



            <button 
            onClick={applyJob}
            className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                Apply
            </button>
        </div>
    );
}

export default JobCard;