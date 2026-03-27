function Card({ title, price, desc, rating, image }) {
  return (
    <div className="bg-white shadow-xl rounded-2xl overflow-hidden w-72 hover:scale-105 duration-300">
      <img 
      src={image} 
      alt={title} 
      className="h-40 w-full object-cover" />

      <div className="p-4">
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="text-gray-600 text-sm mt-1">{desc}</p>

        <div className="flex justify-between items-center mt-3">
          <span className="text-gree-600 font-semibold text-lg">
            Rs.{price}
          </span>
          <span className="text-yellow-500">*{rating}</span>
        </div>

        <button className="mt-4 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">Buy Now</button>
      </div>
    </div>
  );
}
export default Card;
