import { useEffect, useState } from 'react';
import API from '../services/api';
import ApplicationCard from '../components/ApplicationCard';

function MyApplications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    API.get('/applications/my-applications')
      .then((res) => setApplications(res.data.applications))
      .catch(() => alert('Failed to fetch applications'));
  }, []);

  return (
    <div>
      <h2>My Applications</h2>
      {applications.length === 0 && <p>No applications found</p>}
      {applications.map((app) => (
        <ApplicationCard key={app._id} application={app} />
      ))}
    </div>
  );
}

export default MyApplications;
