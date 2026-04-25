import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const TransactionsForm = () => {
  const [transactionId, setTransactionId] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [transactionType, setTransactionType] = useState('Deposit');
  const [amount, setAmount] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/transactions', {
        transactionId: parseInt(transactionId, 10),
        accountNumber: parseInt(accountNumber, 10),
        transactionType,
        amount: parseFloat(amount),
      });
      navigate('/transactions');
    } catch (error) {
      console.error('Error creating transaction:', error);
    }
  };

  return (
    <div>
      <h2>Create Transaction</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Transaction ID:</label>
          <input
            type="number"
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Account Number:</label>
          <input
            type="number"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Transaction Type:</label>
          <select value={transactionType} onChange={(e) => setTransactionType(e.target.value)}>
            <option value="Deposit">Deposit</option>
            <option value="Withdrawal">Withdrawal</option>
          </select>
        </div>
        <div>
          <label>Amount:</label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>
        <button type="submit">Save Transaction</button>
        <Link to="/transactions">
          <button type="button" style={{ marginLeft: '10px' }}>
            Cancel
          </button>
        </Link>
      </form>
    </div>
  );
};

export default TransactionsForm;
