import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { internshipService } from '../services/internshipService';
import { applicationService } from '../services/applicationService';
import { useAuth } from '../context/AuthContext';

const InternshipDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchInternship();
  }, [id]);

  const fetchInternship = async () => {
    try {
      const data = await internshipService.getById(id);
      setInternship(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setApplying(true);
    try {
      await applicationService.create({ user: user.id, internship: id });
      setMessage('Application submitted successfully!');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!internship) return <div>Internship not found</div>;

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>{internship.title}</h1>
      <h3>{internship.company?.name}</h3>
      <p><strong>Location:</strong> {internship.location}</p>
      <p><strong>Stipend:</strong> ₹{internship.stipend}</p>
      <p><strong>Duration:</strong> {internship.durationWeeks} weeks</p>
      <p><strong>Tags:</strong> {internship.tags?.join(', ')}</p>
      <p><strong>Description:</strong></p>
      <p>{internship.description}</p>
      {message && <div style={{ color: message.includes('success') ? 'green' : 'red', marginTop: '10px' }}>{message}</div>}
      <button
        onClick={handleApply}
        disabled={applying}
        style={{ marginTop: '20px', padding: '10px 20px', background: '#28a745', color: 'white', border: 'none' }}
      >
        {applying ? 'Applying...' : 'Apply Now'}
      </button>
    </div>
  );
};

export default InternshipDetail;
