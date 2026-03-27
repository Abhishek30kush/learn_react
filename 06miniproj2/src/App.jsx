import React from "react";
import Navbar from "./components/Navbar";
import JobCard from "./components/JobCard";
const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    salary: "Rs. 12 LPA",
    location: "Remote",
    type: "Remote"
  },
  {
    id: 2,
    title: "React Developer",
    company: "Amazon",
    salary: "Rs. 10 LPA",
    location: "Bangalore",
    type: "Onsite"
  },
  {
    id: 3,
    title: "UI Engineer",
    company: "Microsoft",
    salary: "Rs. 15 LPA",
    location: "Hyderbad",
    type: "Onsite"
  }
];

function App() {
  return (
    <div className="min-h-screen bg-gray-800">
      <Navbar />

      <div className="p-8 flex gap-8 flex-wrap justify-center">
           {jobs.map(job => (
          <JobCard
            key={job.id}
            title={job.title}
            company={job.company}
            salary={job.salary}
            location={job.location}
            type={job.type}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
