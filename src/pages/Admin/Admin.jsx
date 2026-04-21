// src/pages/admin/Admin.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Home from './Home.jsx';
import PageHeader from '../../components/PageHeader.jsx';

const Admin = () => {
  return (
    <div>
      <PageHeader title={"Admin"} curPage={"Admin"} />
      <Home />
    </div>
  );
};

export default Admin;
