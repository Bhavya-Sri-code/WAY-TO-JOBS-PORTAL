function JobCard({ job, onApply }) {
  return (
    <div style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
      <h3>{job.title}</h3>
      <p>{job.description}</p>
      <p>Location: {job.location}</p>
      <p>Salary: {job.salary}</p>
      <p>Posted By: {job.postedBy.name}</p>
      {onApply && <button onClick={() => onApply(job._id)}>Apply</button>}
    </div>
  );
}

export default JobCard;
