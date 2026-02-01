import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';

function UpdateJob() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState({ title: '', description: '', location: '', salary: '' });

  useEffect(() => {
    API.get(`/jobs/${jobId}`)
      .then((res) => setJob(res.data))
      .catch(() => alert('Failed to fetch job'));
  }, [jobId]);

  const handleUpdate = async () => {
    try {
      await API.put(`/jobs/${jobId}`, job);
      alert('Job updated successfully');
      navigate('/employer-dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div>
      <h2>Update Job</h2>
      <input placeholder="Title" value={job.title} onChange={(e) => setJob({ ...job, title: e.target.value })} />
      <input
        placeholder="Description"
        value={job.description}
        onChange={(e) => setJob({ ...job, description: e.target.value })}
      />
      <input placeholder="Location" value={job.location} onChange={(e) => setJob({ ...job, location: e.target.value })} />
      <input placeholder="Salary" value={job.salary} onChange={(e) => setJob({ ...job, salary: e.target.value })} />
      <button onClick={handleUpdate}>Update Job</button>
    </div>
  );
}

export default UpdateJob;
