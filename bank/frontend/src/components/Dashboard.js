import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div>
      <h1>Bank Management Dashboard</h1>
      <p>Welcome to your bank management system.</p>
      <div style={{ display: 'grid', gap: '10px', maxWidth: '380px', marginTop: '20px' }}>
        <Link to="/create-account">
          <button>Create Account</button>
        </Link>
        <Link to="/accounts">
          <button>Account List</button>
        </Link>
        <Link to="/create-branch">
          <button>Create Branch</button>
        </Link>
        <Link to="/branches">
          <button>Branch List</button>
        </Link>
        <Link to="/create-loan">
          <button>Create Loan</button>
        </Link>
        <Link to="/loans">
          <button>Loan List</button>
        </Link>
        <Link to="/create-transaction">
          <button>Create Transaction</button>
        </Link>
        <Link to="/transactions">
          <button>Transaction List</button>
        </Link>
        <Link to="/create-user">
          <button>Create User</button>
        </Link>
        <Link to="/users">
          <button>User List</button>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;