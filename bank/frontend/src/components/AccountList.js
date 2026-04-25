//genrate code to list all the acvounts in the bank management system after the account form component and also to perform add delete and other basic crud operations on the accounts in the bank management system
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const AccountList = () => {
  const [accounts, setAccounts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({ accountHolderName: '', accountType: '', balance: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const response = await api.get('/accounts');
      setAccounts(response.data);
      setMessage('');
    } catch (error) {
      console.error('Error fetching accounts:', error);
    }
  };

  const handleDelete = async (accountNumber) => {
    try {
      const response = await api.delete(`/accounts/${accountNumber}`);
      setMessage(response.data || 'Deleted successfully');
      fetchAccounts();
    } catch (error) {
      console.error('Error deleting account:', error);
    }
  };

  const startEdit = (account) => {
    setEditingId(account.accountNumber);
    setEditValues({
      accountHolderName: account.accountHolderName || '',
      accountType: account.accountType || 'Savings',
      balance: account.balance || 0,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValues({ accountHolderName: '', accountType: '', balance: '' });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (accountNumber) => {
    try {
      const response = await api.put(`/accounts/${accountNumber}`, {
        accountHolderName: editValues.accountHolderName,
        accountType: editValues.accountType,
        balance: parseFloat(editValues.balance),
      });
      setMessage(response.data || 'Updated successfully');
      setEditingId(null);
      fetchAccounts();
    } catch (error) {
      console.error('Error updating account:', error);
    }
  };

  return (
    <div>
      <h2>Account List</h2>
      {message && <p>{message}</p>}
      <div style={{ marginBottom: '16px' }}>
        <Link to="/create-account">
          <button style={{ marginRight: '10px' }}>Create New Account</button>
        </Link>
        <Link to="/">
          <button>Back to Dashboard</button>
        </Link>
      </div>

      {accounts.length === 0 ? (
        <p>No accounts found. Create one to get started.</p>
      ) : (
        <table border="1" cellPadding="8" cellSpacing="0">
          <thead>
            <tr>
              <th>Account Number</th>
              <th>Account Holder</th>
              <th>Account Type</th>
              <th>Balance</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((account) => (
              <tr key={account.accountNumber}>
                <td>{account.accountNumber}</td>
                <td>
                  {editingId === account.accountNumber ? (
                    <input
                      type="text"
                      name="accountHolderName"
                      value={editValues.accountHolderName}
                      onChange={handleEditChange}
                    />
                  ) : (
                    account.accountHolderName
                  )}
                </td>
                <td>
                  {editingId === account.accountNumber ? (
                    <select
                      name="accountType"
                      value={editValues.accountType}
                      onChange={handleEditChange}
                    >
                      <option value="Savings">Savings</option>
                      <option value="Checking">Checking</option>
                      <option value="Business">Business</option>
                    </select>
                  ) : (
                    account.accountType
                  )}
                </td>
                <td>
                  {editingId === account.accountNumber ? (
                    <input
                      type="number"
                      name="balance"
                      value={editValues.balance}
                      onChange={handleEditChange}
                    />
                  ) : (
                    account.balance
                  )}
                </td>
                <td>
                  {editingId === account.accountNumber ? (
                    <>
                      <button onClick={() => handleUpdate(account.accountNumber)}>Save</button>
                      <button onClick={cancelEdit} style={{ marginLeft: '8px' }}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(account)}>Edit</button>
                      <button
                        onClick={() => handleDelete(account.accountNumber)}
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

export default AccountList;
