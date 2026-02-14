import React, { useState, useEffect } from 'react';
import { applicationService } from '../services/applicationService';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchApplications();
  }, [user]);

  const fetchApplications = async () => {
    try {
      const data = await applicationService.getAll({ userId: user.id });
      setApplications(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>My Applications</h1>
      {applications.length === 0 ? (
        <p>No applications yet</p>
      ) : (
        <div>
          {applications.map((app) => (
            <div key={app._id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px' }}>
              <h3>{app.internship?.title}</h3>
              <p><strong>Company:</strong> {app.internship?.company?.name}</p>
              <p><strong>Status:</strong> <span style={{ 
                color: app.status === 'hired' ? 'green' : app.status === 'rejected' ? 'red' : 'orange' 
              }}>{app.status}</span></p>
              <p><strong>Applied:</strong> {new Date(app.appliedAt).toLocaleDateString()}</p>
              {app.feedback && <p><strong>Feedback:</strong> {app.feedback}</p>}
              {app.rating && <p><strong>Rating:</strong> {app.rating}/5</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
