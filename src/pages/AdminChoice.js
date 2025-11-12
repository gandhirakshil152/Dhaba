import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminChoice.css';

const AdminChoice = () => {
  const navigate = useNavigate();

  return (
    <div className="admin-body">
      <div className="container">
        <center><h1>Welcome Admin</h1></center>
        <center><button className="btn" onClick={() => navigate('/admin/add')}>
          Add New Dish
        </button></center>
        <center><button className="btn" onClick={() => navigate('/admin/edit')}>
          Edit Existing Menu
        </button></center>
      </div>
    </div>
  ); 
};

export default AdminChoice;
