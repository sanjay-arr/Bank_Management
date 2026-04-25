import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const LoansForm = () => {
  const [loanId, setLoanId] = useState('');
  const [loanType, setLoanType] = useState('Personal');
  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/loans', {
        loanId: parseInt(loanId, 10),
        loanType,
        loanAmount: parseFloat(loanAmount),
        interestRate: parseFloat(interestRate),
      });
      navigate('/loans');
    } catch (error) {
      console.error('Error creating loan:', error);
    }
  };

  return (
    <div>
      <h2>Create Loan</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Loan ID:</label>
          <input
            type="number"
            value={loanId}
            onChange={(e) => setLoanId(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Loan Type:</label>
          <input
            type="text"
            value={loanType}
            onChange={(e) => setLoanType(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Loan Amount:</label>
          <input
            type="number"
            step="0.01"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Interest Rate:</label>
          <input
            type="number"
            step="0.01"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
            required
          />
        </div>
        <button type="submit">Save Loan</button>
        <Link to="/loans">
          <button type="button" style={{ marginLeft: '10px' }}>
            Cancel
          </button>
        </Link>
      </form>
    </div>
  );
};

export default LoansForm;
