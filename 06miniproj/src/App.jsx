import React from "react";
import StudentCard from "./components/StudentCard";
import Navbar from "./components/Navbar";

const students = [
  {
    id: 1,
    name: "Rahul Sharma",
    className: "12th",
    marks: 89,
    city: "Delhi",
    status: "Active",
  },
   {
    id: 2,
    name: "Anjali Verma",
    className: "11th",
    marks: 92,
    city: "Lucknow",
    status: "Active",
  },
   {
    id: 3,
    name: "Rohit Singh",
    className: "10th",
    marks: 61,
    city: "Kanpur",
    status: "Inactive",
  },
];
const App = () => {
  return (
    <div className="min-h-screen bg-gray-800">
      <Navbar />
      <div className="p-8 flex gap-8 flex-wrap justify-center">
        {students.map((s) => (
          <StudentCard
            key={s.id}
            name={s.name}
            className={s.className}
            marks={s.marks}
            city={s.city}
            status={s.status}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
