import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const BranchList = () => {
  const [branches, setBranches] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({ branchName: '', branchLocation: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchBranches();
  }, []);

  const fetchBranches = async () => {
    try {
      const response = await api.get('/branches');
      setBranches(response.data);
      setMessage('');
    } catch (error) {
      console.error('Error fetching branches:', error);
    }
  };

  const handleDelete = async (branchId) => {
    try {
      const response = await api.delete(`/branches/${branchId}`);
      setMessage(response.data || 'Deleted successfully');
      fetchBranches();
    } catch (error) {
      console.error('Error deleting branch:', error);
    }
  };

  const startEdit = (branch) => {
    setEditingId(branch.branchId);
    setEditValues({
      branchName: branch.branchName || '',
      branchLocation: branch.branchLocation || '',
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValues({ branchName: '', branchLocation: '' });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (branchId) => {
    try {
      const response = await api.put(`/branches/${branchId}`, {
        branchName: editValues.branchName,
        branchLocation: editValues.branchLocation,
      });
      setMessage(response.data || 'Updated successfully');
      setEditingId(null);
      fetchBranches();
    } catch (error) {
      console.error('Error updating branch:', error);
    }
  };

  return (
    <div>
      <h2>Branch List</h2>
      {message && <p>{message}</p>}
      <div style={{ marginBottom: '16px' }}>
        <Link to="/create-branch">
          <button style={{ marginRight: '10px' }}>Create Branch</button>
        </Link>
        <Link to="/">
          <button>Back to Dashboard</button>
        </Link>
      </div>

      {branches.length === 0 ? (
        <p>No branches found. Add a branch to get started.</p>
      ) : (
        <table border="1" cellPadding="8" cellSpacing="0">
          <thead>
            <tr>
              <th>Branch ID</th>
              <th>Branch Name</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {branches.map((branch) => (
              <tr key={branch.branchId}>
                <td>{branch.branchId}</td>
                <td>
                  {editingId === branch.branchId ? (
                    <input
                      type="text"
                      name="branchName"
                      value={editValues.branchName}
                      onChange={handleEditChange}
                    />
                  ) : (
                    branch.branchName
                  )}
                </td>
                <td>
                  {editingId === branch.branchId ? (
                    <input
                      type="text"
                      name="branchLocation"
                      value={editValues.branchLocation}
                      onChange={handleEditChange}
                    />
                  ) : (
                    branch.branchLocation
                  )}
                </td>
                <td>
                  {editingId === branch.branchId ? (
                    <>
                      <button onClick={() => handleUpdate(branch.branchId)}>Save</button>
                      <button onClick={cancelEdit} style={{ marginLeft: '8px' }}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(branch)}>Edit</button>
                      <button
                        onClick={() => handleDelete(branch.branchId)}
                        style={{ marginLeft: '8px' }}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default BranchList;
