import React from "react";
import { useLocation } from "react-router-dom";

const jobs = [
  {
    id: "1",
    title: "PHP Developer/Backend Developer",
    location: "Noida, Uttar Pradesh",
    experience: "Mid-Senior (Min 2 years)",
    type: "Full-Time - On-Site",
    skills: ["PHP", "jQuery", "GitHub", "Codeigniter", "CakePHP", "SQL", "Node.js", "React.js"],
  },
  {
    id: "2",
    title: "Key Account Manager",
    location: "Noida, Uttar Pradesh",
    experience: "Mid-Senior (Min 2 years)",
    type: "Full-Time - On-Site",
    skills: ["Client Servicing", "Account Management", "Negotiation", "6+ More"],
  },
  {
    id: "3",
    title: "BDM - Acquisition Domestic Sales",
    location: "Noida, Uttar Pradesh",
    experience: "Mid-Senior (Min 2 years)",
    type: "Full-Time - On-Site",
    skills: ["Client Acquisition", "Sales Prospecting (Hunting)", "Revenue Generation", "4+ More"],
  },
  {
    id: "4",
    title: "BDM - Acquisition International Sales",
    location: "Noida, Uttar Pradesh",
    experience: "Mid-Senior (Min 2 years)",
    type: "Full-Time - On-Site",
    skills: ["Global Business Developmen", "B2B Sales", "Networking", "+3 More"],
  },
];

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const ApplyPost = () => {
  const query = useQuery();
  const searchId = query.get("search");
  const selectedJob = jobs.find((job) => job.id === searchId);

  if (!selectedJob) {
    return <p className="error-message">Job not found. Please check the job ID.</p>;
  }

  return (
    <div className="col-xl-6 col-md-8 mx-auto">
      <div className="box-content">
        <h2>{selectedJob.title}</h2>
        <p>{selectedJob.location}</p>
        <p><strong>{selectedJob.experience}</strong></p>
        <p><strong>{selectedJob.type}</strong></p>
        <div className="skills">
          {selectedJob.skills.map((skill, i) => (
            <div key={i} className="badge badge-secondary">{skill}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ApplyPost;
