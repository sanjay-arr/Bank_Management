import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const LoansList = () => {
  const [loans, setLoans] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({ loanType: '', loanAmount: '', interestRate: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      const response = await api.get('/loans');
      setLoans(response.data);
      setMessage('');
    } catch (error) {
      console.error('Error fetching loans:', error);
    }
  };

  const handleDelete = async (loanId) => {
    try {
      const response = await api.delete(`/loans/${loanId}`);
      setMessage(response.data || 'Deleted successfully');
      fetchLoans();
    } catch (error) {
      console.error('Error deleting loan:', error);
    }
  };

  const startEdit = (loan) => {
    setEditingId(loan.loanId);
    setEditValues({
      loanType: loan.loanType || '',
      loanAmount: loan.loanAmount || 0,
      interestRate: loan.interestRate || 0,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValues({ loanType: '', loanAmount: '', interestRate: '' });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (loanId) => {
    try {
      const response = await api.put(`/loans/${loanId}`, {
        loanType: editValues.loanType,
        loanAmount: parseFloat(editValues.loanAmount),
        interestRate: parseFloat(editValues.interestRate),
      });
      setMessage(response.data || 'Updated successfully');
      setEditingId(null);
      fetchLoans();
    } catch (error) {
      console.error('Error updating loan:', error);
    }
  };

  return (
    <div>
      <h2>Loan List</h2>
      {message && <p>{message}</p>}
      <div style={{ marginBottom: '16px' }}>
        <Link to="/create-loan">
          <button style={{ marginRight: '10px' }}>Create Loan</button>
        </Link>
        <Link to="/">
          <button>Back to Dashboard</button>
        </Link>
      </div>

      {loans.length === 0 ? (
        <p>No loans found. Create one to get started.</p>
      ) : (
        <table border="1" cellPadding="8" cellSpacing="0">
          <thead>
            <tr>
              <th>Loan ID</th>
              <th>Loan Type</th>
              <th>Amount</th>
              <th>Interest Rate</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((loan) => (
              <tr key={loan.loanId}>
                <td>{loan.loanId}</td>
                <td>
                  {editingId === loan.loanId ? (
                    <input
                      type="text"
                      name="loanType"
                      value={editValues.loanType}
                      onChange={handleEditChange}
                    />
                  ) : (
                    loan.loanType
                  )}
                </td>
                <td>
                  {editingId === loan.loanId ? (
                    <input
                      type="number"
                      name="loanAmount"
                      value={editValues.loanAmount}
                      onChange={handleEditChange}
                    />
                  ) : (
                    loan.loanAmount
                  )}
                </td>
                <td>
                  {editingId === loan.loanId ? (
                    <input
                      type="number"
                      name="interestRate"
                      value={editValues.interestRate}
                      onChange={handleEditChange}
                    />
                  ) : (
                    loan.interestRate
                  )}
                </td>
                <td>
                  {editingId === loan.loanId ? (
                    <>
                      <button onClick={() => handleUpdate(loan.loanId)}>Save</button>
                      <button onClick={cancelEdit} style={{ marginLeft: '8px' }}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(loan)}>Edit</button>
                      <button
                        onClick={() => handleDelete(loan.loanId)}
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

export default LoansList;
