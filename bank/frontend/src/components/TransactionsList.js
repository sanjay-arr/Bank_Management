import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const TransactionsList = () => {
  const [transactions, setTransactions] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({ accountNumber: '', transactionType: '', amount: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await api.get('/transactions');
      setTransactions(response.data);
      setMessage('');
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  const handleDelete = async (transactionId) => {
    try {
      const response = await api.delete(`/transactions/${transactionId}`);
      setMessage(response.data || 'Deleted successfully');
      fetchTransactions();
    } catch (error) {
      console.error('Error deleting transaction:', error);
    }
  };

  const startEdit = (transaction) => {
    setEditingId(transaction.transactionId);
    setEditValues({
      accountNumber: transaction.accountNumber || '',
      transactionType: transaction.transactionType || 'Deposit',
      amount: transaction.amount || 0,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValues({ accountNumber: '', transactionType: '', amount: '' });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (transactionId) => {
    try {
      const response = await api.put(`/transactions/${transactionId}`, {
        accountNumber: parseInt(editValues.accountNumber, 10),
        transactionType: editValues.transactionType,
        amount: parseFloat(editValues.amount),
      });
      setMessage(response.data || 'Updated successfully');
      setEditingId(null);
      fetchTransactions();
    } catch (error) {
      console.error('Error updating transaction:', error);
    }
  };

  return (
    <div>
      <h2>Transaction List</h2>
      {message && <p>{message}</p>}
      <div style={{ marginBottom: '16px' }}>
        <Link to="/create-transaction">
          <button style={{ marginRight: '10px' }}>Create Transaction</button>
        </Link>
        <Link to="/">
          <button>Back to Dashboard</button>
        </Link>
      </div>

      {transactions.length === 0 ? (
        <p>No transactions found. Add one to get started.</p>
      ) : (
        <table border="1" cellPadding="8" cellSpacing="0">
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Account Number</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.transactionId}>
                <td>{transaction.transactionId}</td>
                <td>
                  {editingId === transaction.transactionId ? (
                    <input
                      type="number"
                      name="accountNumber"
                      value={editValues.accountNumber}
                      onChange={handleEditChange}
                    />
                  ) : (
                    transaction.accountNumber
                  )}
                </td>
                <td>
                  {editingId === transaction.transactionId ? (
                    <select
                      name="transactionType"
                      value={editValues.transactionType}
                      onChange={handleEditChange}
                    >
                      <option value="Deposit">Deposit</option>
                      <option value="Withdrawal">Withdrawal</option>
                    </select>
                  ) : (
                    transaction.transactionType
                  )}
                </td>
                <td>
                  {editingId === transaction.transactionId ? (
                    <input
                      type="number"
                      name="amount"
                      value={editValues.amount}
                      onChange={handleEditChange}
                    />
                  ) : (
                    transaction.amount
                  )}
                </td>
                <td>
                  {editingId === transaction.transactionId ? (
                    <>
                      <button onClick={() => handleUpdate(transaction.transactionId)}>Save</button>
                      <button onClick={cancelEdit} style={{ marginLeft: '8px' }}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(transaction)}>Edit</button>
                      <button
                        onClick={() => handleDelete(transaction.transactionId)}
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

export default TransactionsList;
