import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const BranchForm = () => {
  const [branchId, setBranchId] = useState('');
  const [branchName, setBranchName] = useState('');
  const [branchLocation, setBranchLocation] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/branches', {
        branchId: parseInt(branchId, 10),
        branchName,
        branchLocation,
      });
      navigate('/branches');
    } catch (error) {
      console.error('Error creating branch:', error);
    }
  };

  return (
    <div>
      <h2>Create Branch</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Branch ID:</label>
          <input
            type="number"
            value={branchId}
            onChange={(e) => setBranchId(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Branch Name:</label>
          <input
            type="text"
            value={branchName}
            onChange={(e) => setBranchName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Branch Location:</label>
          <input
            type="text"
            value={branchLocation}
            onChange={(e) => setBranchLocation(e.target.value)}
            required
          />
        </div>
        <button type="submit">Save Branch</button>
        <Link to="/branches">
          <button type="button" style={{ marginLeft: '10px' }}>
            Cancel
          </button>
        </Link>
      </form>
    </div>
  );
};

export default BranchForm;
