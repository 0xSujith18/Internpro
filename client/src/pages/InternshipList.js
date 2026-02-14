import React, { useState, useEffect } from 'react';
import { internshipService } from '../services/internshipService';
import { Link } from 'react-router-dom';

const InternshipList = () => {
  const [internships, setInternships] = useState([]);
  const [filters, setFilters] = useState({ search: '', location: '', tags: '', minStipend: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInternships();
  }, []);

  const fetchInternships = async () => {
    try {
      const data = await internshipService.getAll(filters);
      setInternships(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchInternships();
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Internships</h1>
      <form onSubmit={handleSearch} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <input
          type="text"
          placeholder="Location"
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <input
          type="number"
          placeholder="Min Stipend"
          value={filters.minStipend}
          onChange={(e) => setFilters({ ...filters, minStipend: e.target.value })}
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <button type="submit" style={{ padding: '8px 16px', background: '#007bff', color: 'white', border: 'none' }}>
          Search
        </button>
      </form>
      <div>
        {internships.map((internship) => (
          <div key={internship._id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px' }}>
            <h3><Link to={`/internships/${internship._id}`}>{internship.title}</Link></h3>
            <p><strong>Company:</strong> {internship.company?.name}</p>
            <p><strong>Location:</strong> {internship.location}</p>
            <p><strong>Stipend:</strong> ₹{internship.stipend}</p>
            <p><strong>Duration:</strong> {internship.durationWeeks} weeks</p>
            <p><strong>Tags:</strong> {internship.tags?.join(', ')}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InternshipList;
