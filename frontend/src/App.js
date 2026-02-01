import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'; // <-- correct path
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Jobs from './pages/Job';
import MyApplications from './pages/MyApplications';
import EmployerDashboard from './pages/EmployerDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import JobDetails from './pages/JobDetails';
import UpdateJob from './pages/UpdateJob';
import EmployerApplications from './pages/EmployerApplications';
function App() {
  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/update-job/:jobId" element={<UpdateJob />} />

        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/jobs" element={<Jobs/>}/>
        <Route path="/myapplications" element={<MyApplications/>}/>
        <Route path="/employer-dashboard" element={<EmployerDashboard/>}/>
        <Route path="/dashboard" element={ <ProtectedRoute role="jobSeeker"> <Dashboard />
         </ProtectedRoute>
  }
/>
<Route path="/employer-dashboard" element={<EmployerDashboard />} />
<Route
  path="/employer-dashboard"
  element={
    <ProtectedRoute role="employer">
      <EmployerDashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/employer"
  element={
    <ProtectedRoute role="employer">
      <EmployerDashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/employer/job/:jobId/applications"
  element={<EmployerApplications />}
/>

<Route path="/job/:jobId" element={<JobDetails />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
