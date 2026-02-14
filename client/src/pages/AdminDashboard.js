import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { applicationService } from '../services/applicationService';

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const data = await api.get('/admin/analytics');
      setAnalytics(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Admin Dashboard</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' }}>
        <div style={{ border: '1px solid #ddd', padding: '20px', textAlign: 'center' }}>
          <h2>{analytics.counts.users}</h2>
          <p>Users</p>
        </div>
        <div style={{ border: '1px solid #ddd', padding: '20px', textAlign: 'center' }}>
          <h2>{analytics.counts.companies}</h2>
          <p>Companies</p>
        </div>
        <div style={{ border: '1px solid #ddd', padding: '20px', textAlign: 'center' }}>
          <h2>{analytics.counts.internships}</h2>
          <p>Internships</p>
        </div>
        <div style={{ border: '1px solid #ddd', padding: '20px', textAlign: 'center' }}>
          <h2>{analytics.counts.applications}</h2>
          <p>Applications</p>
        </div>
      </div>
      <h2>Applications by Status</h2>
      <div style={{ marginBottom: '30px' }}>
        {analytics.applicationsByStatus.map((item) => (
          <div key={item._id} style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>
            <strong>{item._id}:</strong> {item.count}
          </div>
        ))}
      </div>
      <button
        onClick={() => applicationService.exportCSV()}
        style={{ padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', marginBottom: '20px' }}
      >
        Export Applications CSV
      </button>
      <h2>Recent Applications</h2>
      <div>
        {analytics.recentApplications.map((app) => (
          <div key={app._id} style={{ border: '1px solid #ddd', padding: '10px', marginBottom: '10px' }}>
            <p><strong>User:</strong> {app.user?.name} ({app.user?.email})</p>
            <p><strong>Internship:</strong> {app.internship?.title}</p>
            <p><strong>Status:</strong> {app.status}</p>
            <p><strong>Applied:</strong> {new Date(app.appliedAt).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
