import React from "react";
import Card from "./components/Card";

const courses = [
  {
    id: 1,
    title: "React JS",
    desc: "Complete frontend Library",
    price: 999,
    rating: 4.8,
    image:"https://images.unsplash.com/photo-1769356814886-abdadde25ea7?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },

  {
    id: 2,
    title: "TailWind CSS",
    desc: "Modern UI framework",
    price: 499,
    rating: 4.6,
    image:"https://images.unsplash.com/photo-1769251297393-8178b5988b08?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    title: "JavaScript",
    desc: "Core Programming Language",
    price: 799,
    rating: 4.7,
    image:"https://images.unsplash.com/photo-1769614923544-1a147f778ea6?q=80&w=1967&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  }
];

const App = () => {
  return (
    
      <div className="min-h-screen bg-gray-800 flex flex-wrap gap-8 justify-center items-center p-8">
        {courses.map(course  => (
          <Card
            key={course.id}
            title={course.title}
            desc={course.desc}
            price={course.price}
            rating={course.rating}
            image={course.image}
          />
        ))}
      </div>
  );
};

export default App;
