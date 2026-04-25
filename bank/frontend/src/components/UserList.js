import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({ username: '', password: '', role: 'Customer' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users');
      setUsers(response.data);
      setMessage('');
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleDelete = async (userId) => {
    try {
      const response = await api.delete(`/users/${userId}`);
      setMessage(response.data || 'Deleted successfully');
      fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const startEdit = (user) => {
    setEditingId(user.userId);
    setEditValues({
      username: user.username || '',
      password: user.password || '',
      role: user.role || 'Customer',
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValues({ username: '', password: '', role: 'Customer' });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (userId) => {
    try {
      const response = await api.put(`/users/${userId}`, {
        username: editValues.username,
        password: editValues.password,
        role: editValues.role,
      });
      setMessage(response.data || 'Updated successfully');
      setEditingId(null);
      fetchUsers();
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  return (
    <div>
      <h2>User List</h2>
      {message && <p>{message}</p>}
      <div style={{ marginBottom: '16px' }}>
        <Link to="/create-user">
          <button style={{ marginRight: '10px' }}>Create User</button>
        </Link>
        <Link to="/">
          <button>Back to Dashboard</button>
        </Link>
      </div>

      {users.length === 0 ? (
        <p>No users found. Create one to get started.</p>
      ) : (
        <table border="1" cellPadding="8" cellSpacing="0">
          <thead>
            <tr>
              <th>User ID</th>
              <th>Username</th>
              <th>Password</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.userId}>
                <td>{user.userId}</td>
                <td>
                  {editingId === user.userId ? (
                    <input
                      type="text"
                      name="username"
                      value={editValues.username}
                      onChange={handleEditChange}
                    />
                  ) : (
                    user.username
                  )}
                </td>
                <td>
                  {editingId === user.userId ? (
                    <input
                      type="text"
                      name="password"
                      value={editValues.password}
                      onChange={handleEditChange}
                    />
                  ) : (
                    user.password
                  )}
                </td>
                <td>
                  {editingId === user.userId ? (
                    <select name="role" value={editValues.role} onChange={handleEditChange}>
                      <option value="Customer">Customer</option>
                      <option value="Employee">Employee</option>
                      <option value="Branch Manager">Branch Manager</option>
                    </select>
                  ) : (
                    user.role
                  )}
                </td>
                <td>
                  {editingId === user.userId ? (
                    <>
                      <button onClick={() => handleUpdate(user.userId)}>Save</button>
                      <button onClick={cancelEdit} style={{ marginLeft: '8px' }}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(user)}>Edit</button>
                      <button
                        onClick={() => handleDelete(user.userId)}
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

export default UserList;
