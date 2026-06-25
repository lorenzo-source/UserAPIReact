// src/AddUser.js
import React, { useState } from 'react';
import axios from 'axios';

const AddUser = ({ addNewUser }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    const user = { name, email };

    try {
      // Send the new user data to the backend
      const response = await axios.post('http://localhost:8080/api/users', user);

      // Inform the user that the user was added
      alert('User added successfully!');

      // Clear the form fields
      setName('');
      setEmail('');

      // Pass the newly added user back to the parent component
      addNewUser(response.data);
    } catch (error) {
      alert('Error adding user');
    }
  };

  return (
    <div className="container mt-5">
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">Add User</button>
      </form>
    </div>
  );
};

export default AddUser;
