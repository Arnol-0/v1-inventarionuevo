import React from 'react';
import { NavLink } from 'react-router-dom';
import { Package, LayoutGrid, MapPin, ShoppingBag, FileText, Settings, User, BellRing } from 'lucide-react';
import { useInventory } from '../context/InventoryContext';

const navItem = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '10px 12px',
  borderRadius: 8,
  fontSize: 14,
  textDecoration: 'none'
};

export default function Sidebar() {
  const { currentUser, theme } = useInventory();
  const accent = '#ff6b35';
  const bg = theme === 'dark' ? '#111827' : '#fff';
  const border = theme === 'dark' ? '#1f2937' : '#e2e8f0';
  const text = theme === 'dark' ? '#cbd5e1' : '#4a5568';
  const muted = theme === 'dark' ? '#94a3b8' : '#718096';
  const activeBg = theme === 'dark' ? '#1f2937' : '#fff5f0';
  const isAdmin = currentUser?.role === 'admin';
  return (
    <aside style={{width: 220, borderRight: `1px solid ${border}`, padding: 16, display: 'flex', flexDirection: 'column', gap: 8, background: bg}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: 8, marginBottom: 8}}>
        <div style={{ background: 'linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%)', padding: 8, borderRadius: 10 }}>
          <Package size={20} color="white" />
        </div>
        <div>
          <div style={{fontWeight: 800, color: theme === 'dark' ? '#e5e7eb' : '#1a202c'}}>Admin Central</div>
          <div style={{fontSize: 12, color: muted}}>Portal de Gestión</div>
        </div>
      </div>

      {isAdmin && (
        <>
          <NavLink to="/" end style={({isActive}) => ({...navItem, background: isActive ? activeBg : 'transparent', color: isActive ? accent : text, borderLeft: isActive ? `3px solid ${accent}` : '3px solid transparent'})}>
            <LayoutGrid size={18} /> Panel
          </NavLink>
          <NavLink to="/locations" style={({isActive}) => ({...navItem, background: isActive ? activeBg : 'transparent', color: isActive ? accent : text, borderLeft: isActive ? `3px solid ${accent}` : '3px solid transparent'})}>
            <MapPin size={18} /> Locales
          </NavLink>
          <NavLink to="/products" style={({isActive}) => ({...navItem, background: isActive ? activeBg : 'transparent', color: isActive ? accent : text, borderLeft: isActive ? `3px solid ${accent}` : '3px solid transparent'})}>
            <ShoppingBag size={18} /> Productos
          </NavLink>
          <NavLink to="/reports" style={({isActive}) => ({...navItem, background: isActive ? activeBg : 'transparent', color: isActive ? accent : text, borderLeft: isActive ? `3px solid ${accent}` : '3px solid transparent'})}>
            <FileText size={18} /> Reportes
          </NavLink>
          <NavLink to="/users" style={({isActive}) => ({...navItem, background: isActive ? activeBg : 'transparent', color: isActive ? accent : text, borderLeft: isActive ? `3px solid ${accent}` : '3px solid transparent'})}>
            <User size={18} /> Usuarios
          </NavLink>
          <NavLink to="/settings" style={({isActive}) => ({...navItem, background: isActive ? activeBg : 'transparent', color: isActive ? accent : text, borderLeft: isActive ? `3px solid ${accent}` : '3px solid transparent'})}>
            <Settings size={18} /> Configuración
          </NavLink>
          <NavLink to="/alerts" style={({isActive}) => ({...navItem, background: isActive ? activeBg : 'transparent', color: isActive ? accent : text, borderLeft: isActive ? `3px solid ${accent}` : '3px solid transparent'})}>
            <BellRing size={18} /> Alertas
          </NavLink>
        </>
      )}
      {!isAdmin && (
        <>
          <NavLink to="/" end style={({isActive}) => ({...navItem, background: isActive ? activeBg : 'transparent', color: isActive ? accent : text, borderLeft: isActive ? `3px solid ${accent}` : '3px solid transparent'})}>
            <LayoutGrid size={18} /> Panel
          </NavLink>
          <NavLink to="/products" style={({isActive}) => ({...navItem, background: isActive ? activeBg : 'transparent', color: isActive ? accent : text, borderLeft: isActive ? `3px solid ${accent}` : '3px solid transparent'})}>
            <ShoppingBag size={18} /> Productos
          </NavLink>
          <NavLink to="/settings" style={({isActive}) => ({...navItem, background: isActive ? activeBg : 'transparent', color: isActive ? accent : text, borderLeft: isActive ? `3px solid ${accent}` : '3px solid transparent'})}>
            <Settings size={18} /> Configuración
          </NavLink>
        </>
      )}

      <div style={{marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 10, padding: 10, border: `1px solid ${border}`, borderRadius: 10}}>
        <div style={{width: 32, height: 32, borderRadius: '50%', background: theme === 'dark' ? '#253041' : '#edf2f7', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <User size={18} color={text} />
        </div>
        <div style={{fontSize: 12}}>
          <div style={{fontWeight: 700, color: theme === 'dark' ? '#e5e7eb' : '#1a202c'}}>{currentUser?.name || 'Invitado'}</div>
          <div style={{color: muted}}>{currentUser?.role === 'admin' ? 'Administrador' : currentUser ? 'Usuario' : 'Sin sesión'}</div>
        </div>
      </div>
    </aside>
  );
}
