import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Index from './pages/Index';
import AdminChoice from './pages/AdminChoice';
import AddItem from './pages/AddItem';
import EditMenu from './pages/EditMenu';
import ClientPage from './pages/ClientPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/admin" element={<AdminChoice />} />
      <Route path="/admin/add" element={<AddItem />} />
      <Route path="/admin/edit" element={<EditMenu />} />
      <Route path="/client" element={<ClientPage />} />
    </Routes>
  );
}
