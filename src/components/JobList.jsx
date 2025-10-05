import React from "react";
import JobCard from "./JobCard";

function JobList() {
  const jobs = [
    { id: 1, title: "Frontend Developer", company: "TechCorp", location: "Bangalore", isRemote: true, salary: 120000 },
    { id: 2, title: "Backend Developer", company: "CodeWorks", location: "Hyderabad", isRemote: false, salary: 95000 },
    { id: 3, title: "Full Stack Engineer", company: "InnovateX", location: "Remote", isRemote: true, salary: 105000 },
    { id: 4, title: "UI/UX Designer", company: "DesignHub", location: "Pune", isRemote: false, salary: 80000 }
  ];

  return (
    <div>
      <h1>Job Board</h1>
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          title={job.title}
          company={job.company}
          location={job.location}
          salary={job.salary}
          isRemote={job.isRemote}
        />
      ))}
    </div>
  );
}

export default JobList;

