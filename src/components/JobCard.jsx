import React from "react";

function JobCard({ title, company, location, salary, isRemote }) {
  return (
    <div
      style={{
        border: isRemote ? "2px solid green" : "1px solid gray",
        padding: "15px",
        margin: "10px",
        borderRadius: "10px",
      }}
    >
      <h2>{title}</h2>
      <p><strong>Company:</strong> {company}</p>
      <p><strong>Location:</strong> {location}</p>
      
      {isRemote && (
        <p style={{ color: "green", fontWeight: "bold" }}>Remote Job </p>
      )}

      <p>
        {salary > 100000 ? (
          <span style={{ color: "red", fontWeight: "bold" }}>High Paying Job </span>
        ) : (
          <span>Standard Salary</span>
        )}
      </p>

      <button style={{ color: "white", background:"blue", padding: "8px 12px", marginTop: "10px", cursor: "pointer" }}>
        Apply Now
      </button>
    </div>
  );
}

export default JobCard;

