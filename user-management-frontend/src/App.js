// src/App.js
import React from 'react';
import './App.css';
import AddUser from './AddUser';
import UserList from './UserList';

const App = () => {
  return (
    <div className="App">
      <div className="container">
        <h1 className="text-center mt-5">User Management</h1>
        <div className="row mt-4">
          <div className="col-md-6">
            <UserList />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
