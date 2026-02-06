import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { InventoryProvider } from './context/InventoryContext';
import { useInventory } from './context/InventoryContext';
import AppLayout from './layout/AppLayout';
import Dashboard from './pages/Dashboard';
import Locations from './pages/Locations';
import Products from './pages/Products';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import EmailAlerts from './pages/EmailAlerts';
import Login from './pages/Login';
import Users from './pages/Users';

function RouterInner(){
  const { currentUser } = useInventory();
  const isAuthed = !!currentUser;
  const isAdmin = currentUser?.role === 'admin';
  return (
    <Routes>
      {isAuthed ? (
        <>
          <Route path="/" element={<AppLayout />}>
            {isAdmin ? (
              <>
                <Route index element={<Dashboard />} />
                <Route path="locations" element={<Locations />} />
                <Route path="products" element={<Products />} />
                <Route path="reports" element={<Reports />} />
                <Route path="users" element={<Users />} />
                <Route path="settings" element={<Settings />} />
                <Route path="alerts" element={<EmailAlerts />} />
              </>
            ) : (
              <>
                <Route index element={<Dashboard />} />
                <Route path="products" element={<Products />} />
                <Route path="settings" element={<Settings />} />
                {/* Block other paths for non-admin */}
                <Route path="locations" element={<Navigate to="/" replace />} />
                <Route path="reports" element={<Navigate to="/" replace />} />
                <Route path="alerts" element={<Navigate to="/" replace />} />
              </>
            )}
          </Route>
          <Route path="/login" element={<Navigate to="/" replace />} />
        </>
      ) : (
        <>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </>
      )}
    </Routes>
  );
}

export default function AppRouter(){
  return (
    <InventoryProvider>
      <BrowserRouter>
        <RouterInner />
      </BrowserRouter>
    </InventoryProvider>
  );
}
