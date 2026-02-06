import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { Outlet } from 'react-router-dom';
import { useInventory } from '../context/InventoryContext';

export default function AppLayout() {
  const [showNewProduct, setShowNewProduct] = useState(false);
  const { theme } = useInventory();
  const bg = theme === 'dark' ? '#0f172a' : '#f7fafc';

  return (
    <div style={{display: 'flex', height: '100vh', background: bg}}>
      <Sidebar />
      <div style={{display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0}}>
        <Topbar onNewProduct={() => setShowNewProduct(true)} />
        <main style={{padding: 24, overflow: 'auto'}}>
          <Outlet />
        </main>
      </div>

      {showNewProduct && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: theme === 'dark' ? '#111827' : 'white', color: theme === 'dark' ? '#e5e7eb' : 'inherit', width: 520, borderRadius: 12, padding: 24 }}>
            <h2 style={{marginTop: 0}}>Nuevo Producto</h2>
            <p style={{marginTop: 0, color: theme === 'dark' ? '#94a3b8' : '#718096'}}>Este es un modal de demostración. Podemos conectarlo al contexto para guardar al enviar.</p>
            <div style={{display: 'flex', justifyContent: 'flex-end', gap: 8}}>
              <button onClick={() => setShowNewProduct(false)} style={{padding: '8px 12px', border: `1px solid ${theme === 'dark' ? '#1f2937' : '#e2e8f0'}`, background: theme === 'dark' ? '#0f172a' : 'white', color: theme === 'dark' ? '#e5e7eb' : 'inherit', borderRadius: 8}}>Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
