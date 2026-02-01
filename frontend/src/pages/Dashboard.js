import { useEffect, useState } from 'react';
import API from '../services/api';

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    API.get('/protected/dashboard')
      .then((res) => setUser(res.data.user))
      .catch(() => alert('Unauthorized, please login.'));
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      {user ? (
        <>
          <p>ID: {user.id}</p>
          <p>Role: {user.role}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default Dashboard;
