import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';

function JobDetails() {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    API.get(`/jobs/${jobId}`)
      .then((res) => setJob(res.data))
      .catch(() => alert('Failed to fetch job details'));
  }, [jobId]);

  if (!job) return <p>Loading...</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>{job.title}</h2>
      <p>{job.description}</p>
      <p>Location: {job.location}</p>
      <p>Salary: {job.salary}</p>
      <p>Posted By: {job.postedBy.name} ({job.postedBy.role})</p>
    </div>
  );
}

export default JobDetails;
