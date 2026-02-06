import React from 'react';
import { Bell, Plus, HelpCircle } from 'lucide-react';
import { useInventory } from '../context/InventoryContext';

export default function Topbar({ onNewProduct }) {
  const { theme, currentUser } = useInventory();
  const bg = theme === 'dark' ? '#111827' : 'white';
  const border = theme === 'dark' ? '#1f2937' : '#e2e8f0';
  const text = theme === 'dark' ? '#cbd5e1' : '#4a5568';
  const hint = theme === 'dark' ? '#64748b' : '#a0aec0';
  const inputBorder = theme === 'dark' ? '#334155' : '#e2e8f0';
  const inputBg = theme === 'dark' ? '#0f172a' : 'white';
  const inputColor = theme === 'dark' ? '#e5e7eb' : 'inherit';
  const showGlobalAdd = currentUser?.role === 'user' && !!onNewProduct;
  return (
    <header style={{height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', borderBottom: `1px solid ${border}`, background: bg}}>
      <div style={{position: 'relative', maxWidth: 520, flex: 1, margin: '0 16px'}}>
        <input placeholder="Buscar inventario, locales u órdenes..." style={{width: '100%', padding: '10px 40px', border: `1px solid ${inputBorder}`, background: inputBg, color: inputColor, borderRadius: 8, fontSize: 14}} />
        <span style={{position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', color: hint, fontSize: 12}}>Ctrl+K</span>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <button title="Ayuda" style={{background: 'transparent', border: 'none', cursor: 'pointer'}}>
          <HelpCircle size={20} color={text} />
        </button>
        <button title="Notificaciones" style={{background: 'transparent', border: 'none', cursor: 'pointer', position: 'relative'}}>
          <Bell size={20} color={text} />
          <span style={{position: 'absolute', top: -4, right: -4, background: '#f56565', color: 'white', borderRadius: '50%', width: 16, height: 16, fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>3</span>
        </button>
        {showGlobalAdd && (
          <button onClick={onNewProduct} style={{display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', background: 'linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%)', color: 'white', border: 'none', borderRadius: 8, fontWeight: 700, cursor: 'pointer'}}>
            <Plus size={18} /> Nuevo Producto
          </button>
        )}
      </div>
    </header>
  );
}
