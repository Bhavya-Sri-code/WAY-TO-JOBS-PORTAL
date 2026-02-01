function ApplicationCard({ application, onStatusChange }) {
  return (
    <div style={{ border: '1px solid #ccc', margin: '10px', padding: '10px', borderRadius: '5px' }}>
      <h3>{application.applicant?.name || application.job?.title}</h3>
      {application.applicant && <p>Email: {application.applicant.email}</p>}
      {application.job && <p>Job: {application.job.title}</p>}
      <p>Status: {application.status}</p>

      {onStatusChange && (
        <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
          <button onClick={() => onStatusChange(application._id, 'shortlisted')}>Shortlist</button>
          <button onClick={() => onStatusChange(application._id, 'accepted')}>Accept</button>
          <button onClick={() => onStatusChange(application._id, 'rejected')}>Reject</button>
        </div>
      )}
    </div>
  );
}

export default ApplicationCard;
