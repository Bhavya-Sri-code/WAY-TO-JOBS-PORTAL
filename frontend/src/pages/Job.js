import { useEffect, useState } from 'react';
import API from '../services/api';
import JobCard from '../components/JobCard';

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [locationFilter, setLocationFilter] = useState('');
  const [salaryFilter, setSalaryFilter] = useState('');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await API.get('/jobs/all'); // or you can implement query params in backend
      setJobs(res.data);
    } catch (err) {
      alert('Failed to fetch jobs');
    }
  };

  const handleApply = async (jobId) => {
    try {
      await API.post(`/applications/apply/${jobId}`);
      alert('Applied successfully');
    } catch (err) {
      alert(err.response?.data?.message || 'Application failed');
    }
  };

  const filteredJobs = jobs.filter(
    (job) =>
      job.location.toLowerCase().includes(locationFilter.toLowerCase()) &&
      (!salaryFilter || job.salary >= salaryFilter)
  );

  return (
    <div>
      <h2>Available Jobs</h2>

      <div style={{ marginBottom: '20px' }}>
        <input
          placeholder="Filter by location"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        />
        <input
          type="number"
          placeholder="Minimum salary"
          value={salaryFilter}
          onChange={(e) => setSalaryFilter(e.target.value)}
        />
      </div>

      {filteredJobs.length === 0 && <p>No jobs found</p>}

      {filteredJobs.map((job) => (
        <JobCard key={job._id} job={job} onApply={handleApply} />
      ))}
    </div>
  );
}

export default Jobs;
