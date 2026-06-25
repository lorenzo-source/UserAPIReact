// src/UserList.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AddUser from './AddUser';

const UserList = () => {
  const [users, setUsers] = useState([]);

  // Function to fetch the users from the backend
  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/users');
      setUsers(response.data);
    } catch (error) {
      alert('Error fetching users');
    }
  };

  // This function will be passed to AddUser to append the newly added user
  const addNewUser = (newUser) => {
    setUsers((prevUsers) => [...prevUsers, newUser]);
  };

  useEffect(() => {
    fetchUsers(); // Fetch users when the component mounts
  }, []);

  return (
    <div className="container mt-5">
      <div className="row">
        {/* Left side - Add User Form */}
        <div className="col-md-6">
          <h2>Add New User</h2>
          <AddUser addNewUser={addNewUser} />
        </div>

        {/* Right side - User List */}
        <div className="col-md-6">
          <h2>User List</h2>
          <table className="table table-bordered mt-4">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserList;
