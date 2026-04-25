//generate the app.js code for the project of bank management system to perform the basic operations of the bank management system

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import AccountList from './components/AccountList';
import AccountForm from './components/AccountForm';
import BranchList from './components/BranchList';
import BranchForm from './components/BranchForm';
import LoansList from './components/LoansList';
import LoansForm from './components/LoansForm';
import TransactionsList from './components/TransactionsList';
import TransactionsForm from './components/TransactionsForm';
import UserList from './components/UserList';
import UserForm from './components/UserForm';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/accounts" element={<AccountList />} />
        <Route path="/create-account" element={<AccountForm />} />
        <Route path="/branches" element={<BranchList />} />
        <Route path="/create-branch" element={<BranchForm />} />
        <Route path="/loans" element={<LoansList />} />
        <Route path="/create-loan" element={<LoansForm />} />
        <Route path="/transactions" element={<TransactionsList />} />
        <Route path="/create-transaction" element={<TransactionsForm />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/create-user" element={<UserForm />} />
      </Routes>
    </Router>
  );
}
export default App;
