function Navbar(){
    return (
        <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold">CUROS</h1>

            <ul className="flex gap-6">
                <li className="cursor-pointer hover:underline">Home</li>
                <li className="cursor-pointer hover:underline">Courses</li>
                <li className="cursor-pointer hover:underline">Contact</li>
            </ul>
        </nav>
    )
}

export default Navbar;