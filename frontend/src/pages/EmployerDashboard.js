import { useEffect, useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';
function EmployerDashboard() {
      const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [salary, setSalary] = useState('');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await API.get('/jobs/all');
      setJobs(res.data);
    } catch {
      alert('Failed to fetch jobs');
    }
  };

  const handleCreateJob = async () => {
    if (!title || !description || !location || !salary) {
      alert('All fields are required');
      return;
    }

    try {
      await API.post('/jobs/create', {
        title,
        description,
        location,
        salary,
      });

      alert('Job created successfully');

      // reset form
      setTitle('');
      setDescription('');
      setLocation('');
      setSalary('');

      fetchJobs();
    } catch (err) {
      alert(err.response?.data?.message || 'Job creation failed');
    }
  };

  const handleDelete = async (jobId) => {
    try {
      await API.delete(`/jobs/${jobId}`);
      alert('Job deleted');
      fetchJobs();
    } catch {
      alert('Delete failed');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Employer Dashboard</h2>

      {/* CREATE JOB */}
      <div style={{ marginBottom: '30px' }}>
        <h3>Create Job</h3>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        /><br /><br />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        /><br /><br />

        <input
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        /><br /><br />

        <input
          placeholder="Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        /><br /><br />

        <button onClick={handleCreateJob}>Create Job</button>
      </div>

      {/* JOB LIST */}
      <h3>My Jobs</h3>

      {jobs.length === 0 && <p>No jobs posted yet</p>}

      {jobs.map((job) => (
        <div
          key={job._id}
          style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}
        >
          <h4>{job.title}</h4>
          <p>{job.description}</p>
          <p>Location: {job.location}</p>
          <p>Salary: {job.salary}</p>

          <button onClick={() => handleDelete(job._id)}>Delete</button>
          <button
  onClick={() => navigate(`/employer/job/${job._id}/applications`)}
>
  View Applications
</button>

        </div>
      ))}
    </div>
  );
}

export default EmployerDashboard;
