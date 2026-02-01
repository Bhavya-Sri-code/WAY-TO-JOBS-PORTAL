import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const logoUrl =
    'https://scontent.fhyd12-1.fna.fbcdn.net/v/t39.30808-1/241332563_110151271414951_6769924980117356513_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=111&ccb=1-7&_nc_sid=2d3e12&_nc_ohc=jwJBdY2dExgQ7kNvwHh3YaE&_nc_oc=AdmhnLofa4MVLvDT9_-EWrQk8UqhcwggsBdvtGnxrhLi3IaLlLPht01_Z2837oHFQ_0&_nc_zt=24&_nc_ht=scontent.fhyd12-1.fna&_nc_gid=mLfUaz3QKNmgP60UktPqPA&oh=00_AfsUuhTzzKI5qIrNDMd00oSYUOHfgQrQ6FQPl1IEc2UYrg&oe=69850C2C';
  
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  // ✅ Add the styles object here
  const styles = {
    nav: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px 20px',
      backgroundColor: '#007bff',
      color: '#fff',
    },
    left: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    logo: {
      height: '40px',
      width: '40px',
      borderRadius: '50%',
      objectFit: 'cover',
    },
    title: {
      fontWeight: 'bold',
      fontSize: '20px',
    },
    links: {
      display: 'flex',
      gap: '15px',
      alignItems: 'center',
    },
    link: {
      color: '#fff',
      textDecoration: 'none',
    },
    logoutBtn: {
      background: '#fff',
      color: '#007bff',
      border: 'none',
      padding: '5px 10px',
      borderRadius: '5px',
      cursor: 'pointer',
    },
  };

  return (
    <nav style={styles.nav}>
      {/* LEFT SIDE: LOGO + TITLE */}
      <div style={styles.left}>
        <img src={logoUrl} alt="Way to Jobs Logo" style={styles.logo} />
        <span style={styles.title}>Way to Jobs</span>
      </div>

      {/* RIGHT SIDE: LINKS */}
      <div style={styles.links}>
        {token ? (
          <>
            {role === 'employer' && (
              <>
                <Link to="/employer-dashboard" style={styles.link}>
                  Employer Dashboard
                </Link>
                <Link to="/employer-applications" style={styles.link}>
                  Applications
                </Link>
              </>
            )}
            <Link to="/dashboard" style={styles.link}>
              Dashboard
            </Link>
            <Link to="/jobs" style={styles.link}>
              Jobs
            </Link>
            <Link to="/myapplications" style={styles.link}>
              My Applications
            </Link>
            <button onClick={handleLogout} style={styles.logoutBtn}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/" style={styles.link}>
              Login
            </Link>
            <Link to="/register" style={styles.link}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
