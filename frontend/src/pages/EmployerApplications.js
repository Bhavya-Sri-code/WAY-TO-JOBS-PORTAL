import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';

function EmployerApplications() {
  const { jobId } = useParams();
  const [applications, setApplications] = useState([]);

  const fetchApplications = async () => {
    const res = await API.get(`/applications/job/${jobId}`);
    setApplications(res.data);
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateStatus = async (id, status) => {
    await API.put(`/applications/${id}/status`, { status });
    fetchApplications();
  };

  return (
    <div>
      <h2>Job Applications</h2>

      {applications.length === 0 && <p>No applications yet</p>}

      {applications.map((app) => (
        <div key={app._id} style={cardStyle}>
          <p><b>Name:</b> {app.applicant.name}</p>
          <p><b>Email:</b> {app.applicant.email}</p>
          <p><b>Status:</b> {app.status}</p>

          <button onClick={() => updateStatus(app._id, 'shortlisted')}>Shortlist</button>
          <button onClick={() => updateStatus(app._id, 'rejected')}>Reject</button>
        </div>
      ))}
    </div>
  );
}

const cardStyle = {
  border: '1px solid #ccc',
  padding: '15px',
  marginBottom: '10px',
};

export default EmployerApplications;
