import React, { useMemo, useState } from 'react';
import { useInventory, generateId } from '../context/InventoryContext';
import { Plus, Edit2, Trash2, ShieldCheck } from 'lucide-react';

function RolePill({ role }){
  const map = {
    admin: { bg: '#fff7ed', color: '#9a3412', text: 'Admin' },
    user: { bg: '#e0f2fe', color: '#075985', text: 'Personal de tienda' }
  };
  const cfg = map[role] || map.user;
  return <span style={{ background: cfg.bg, color: cfg.color, padding: '4px 8px', borderRadius: 999, fontSize: 12, fontWeight: 700 }}>{cfg.text}</span>;
}

function CreateUserModal({ onClose }){
  const { data, setData } = useInventory();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('user');
  const [locationId, setLocationId] = useState(data.locations[0]?.id || '');

  const orange = '#ff6b35';
  const canSubmit = name && email && (role === 'admin' || (role === 'user' && locationId));

  const roleLabel = role === 'admin' ? 'Admin' : 'Personal de tienda';
  const permissionSummary = role === 'admin'
    ? 'Este usuario tendrá acceso global: podrá gestionar usuarios, configurar el sistema y ver reportes avanzados de todos los locales.'
    : 'Este usuario podrá gestionar el inventario del local asignado, realizar ventas y ver reportes básicos de turno. No tiene acceso a configuraciones globales.';

  const handleCreate = () => {
    if (!canSubmit) return;
    const id = generateId();
    const newUser = {
      id,
      name,
      email,
      password: role === 'admin' ? 'admin123' : 'store123',
      role: role === 'admin' ? 'admin' : 'user',
      locationId: role === 'admin' ? null : locationId,
      twoFactorEnabled: false,
      twoFactorMethod: 'email',
      emailNotifications: true,
      weeklyReports: false
    };
    setData(prev => ({ ...prev, users: [...prev.users, newUser] }));
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && canSubmit) {
      handleCreate();
    }
  };

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(17,24,39,0.55)', backdropFilter:'blur(2px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000 }}>
      <div style={{ background:'#fff', width:'min(92vw, 720px)', borderRadius:16, padding:22, boxShadow:'0 24px 80px rgba(0,0,0,0.35)', border:'1px solid #e2e8f0' }} onKeyDown={handleKeyDown}>
        <style>{`
          .modal-field, .modal-select { width:100%; height:42px; padding:10px 12px; border:1px solid #e2e8f0; border-radius:10px; font-size:14px; box-sizing:border-box; background:#fff; }
          .modal-select { appearance:none; -webkit-appearance:none; -moz-appearance:none; padding-right:34px; }
          .modal-field::placeholder { color:#94a3b8; }
          .modal-field:focus, .modal-select:focus { border-color:${orange}; box-shadow:0 0 0 3px rgba(255,107,53,0.15); outline:none; }
          .modal-select:disabled { background:#f9fafb; color:#94a3b8; cursor:not-allowed; }
          .modal-label { display:block; font-weight:700; color:#374151; margin-bottom:8px; }
        `}</style>
        <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
          <div style={{ width:4, height:24, background:orange, borderRadius:8 }} />
          <h3 style={{ margin:0, fontSize:20, fontWeight:800, color:'#0f172a' }}>Añadir usuario</h3>
        </div>
        <p style={{ marginTop:0, marginBottom:16, color:'#64748b' }}>Crear un nuevo usuario del sistema y asignar rol y local correspondiente.</p>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
          <div>
            <label className="label modal-label">Nombre</label>
            <input className="input modal-field" placeholder="Ej. Juan Pérez" value={name} onChange={e=>setName(e.target.value)} />
          </div>
          <div>
            <label className="label modal-label">Correo electrónico</label>
            <input className="input modal-field" type="email" placeholder="usuario@ejemplo.com" value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div>
            <label className="label modal-label">Rol</label>
            <select className="select modal-select" value={role} onChange={e=>setRole(e.target.value)}>
              <option value="user">Personal de tienda</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div>
            <label className="label modal-label">Local asignado</label>
            <select className="select modal-select" value={locationId} onChange={e=>setLocationId(e.target.value)} disabled={role==='admin'}>
              {data.locations.map(l => (
                <option key={l.id} value={l.id}>{l.name}</option>
              ))}
            </select>
            {role==='admin' && <div style={{ fontSize:12, color:'#64748b', marginTop:6 }}>El administrador tiene acceso a todos los locales.</div>}
          </div>
        </div>

        <div style={{ marginTop:16, background:'#FFF7ED', border:'1px solid #FED7AA', color:'#9A3412', borderRadius:12, padding:12, display:'flex', alignItems:'flex-start', gap:10 }}>
          <ShieldCheck size={18} color="#9A3412" style={{ flexShrink:0 }} />
          <div>
            <div style={{ fontWeight:800 }}>Resumen de permisos: {roleLabel}</div>
            <div style={{ fontSize:13, marginTop:6, lineHeight:1.5 }}>{permissionSummary}</div>
          </div>
        </div>

        <div style={{ height:1, background:'#f1f5f9', margin:'16px 0' }} />

        <div style={{ display:'flex', justifyContent:'flex-end', gap:10 }}>
          <button className="btn" onClick={onClose}>Cancelar</button>
          <button className="btn btn-primary" onClick={handleCreate} disabled={!canSubmit} style={{ background:orange }}>Crear usuario</button>
        </div>
      </div>
    </div>
  );
}

export default function Users(){
  const { data, setData, currentUser } = useInventory();
  const isAdmin = currentUser?.role === 'admin';
  const [query, setQuery] = useState('');
  const [showCreate, setShowCreate] = useState(false);

  const users = useMemo(() => {
    let list = data.users;
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(u => `${u.name} ${u.email} ${u.role}`.toLowerCase().includes(q));
    }
    return list;
  }, [data.users, query]);

  const handleDelete = (id) => {
    if (!window.confirm('¿Eliminar este usuario?')) return;
    setData(prev => ({ ...prev, users: prev.users.filter(u => u.id !== id) }));
  };

  if (!isAdmin) {
    return (
      <div style={{ padding:24 }}>
        <div style={{ background:'#FFF7ED', border:'1px solid #FED7AA', color:'#9A3412', borderRadius:12, padding:16 }}>
          Solo los administradores pueden acceder a esta página.
        </div>
      </div>
    );
  }

  const orange = '#ff6b35';

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
        <div>
          <h1 style={{ margin:0, fontSize:24, fontWeight:800, color:'#1a202c' }}>Gestión de Usuarios</h1>
          <p style={{ margin:0, color:'#718096' }}>Administra usuarios del sistema, roles y acceso por locales.</p>
        </div>
        <button onClick={()=>setShowCreate(true)} style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'10px 14px', background: orange, color:'#fff', border:'none', borderRadius:10, fontWeight:700 }}>
          <Plus size={18} color="#fff" /> Añadir usuario
        </button>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:16 }}>
        <div style={{ background:'#fff', border:'1px solid #e2e8f0', borderRadius:12, boxShadow:'0 2px 8px rgba(0,0,0,0.06)' }}>
          <div style={{ padding:12, borderBottom:'1px solid #f1f5f9', display:'flex', alignItems:'center', gap:8 }}>
            <input className="input" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar por nombre, email o rol..." />
          </div>

          <table style={{ width:'100%', fontSize:14 }}>
            <thead>
              <tr style={{ background:'#f7fafc', borderBottom:'2px solid #e2e8f0' }}>
                <th style={{ padding:12, textAlign:'left', color:'#718096', fontSize:12, fontWeight:700, textTransform:'uppercase' }}>Nombre</th>
                <th style={{ padding:12, textAlign:'left', color:'#718096', fontSize:12, fontWeight:700, textTransform:'uppercase' }}>Email</th>
                <th style={{ padding:12, textAlign:'left', color:'#718096', fontSize:12, fontWeight:700, textTransform:'uppercase' }}>Rol asignado</th>
                <th style={{ padding:12, textAlign:'left', color:'#718096', fontSize:12, fontWeight:700, textTransform:'uppercase' }}>Local</th>
                <th style={{ padding:12, textAlign:'left', color:'#718096', fontSize:12, fontWeight:700, textTransform:'uppercase' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => {
                const loc = u.locationId ? data.locations.find(l => l.id === u.locationId) : null;
                const initials = u.name.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
                return (
                  <tr key={u.id} style={{ borderBottom:'1px solid #e2e8f0' }}>
                    <td style={{ padding:12, display:'flex', alignItems:'center', gap:10 }}>
                      <div style={{ width:28, height:28, borderRadius:999, background:'#f1f5f9', display:'flex', alignItems:'center', justifyContent:'center', color:'#475569', fontSize:12 }}>{initials}</div>
                      <div>
                        <div style={{ fontWeight:700, color:'#1a202c' }}>{u.name}</div>
                      </div>
                    </td>
                    <td style={{ padding:12, color:'#4a5568' }}>{u.email}</td>
                    <td style={{ padding:12 }}><RolePill role={u.role} /></td>
                    <td style={{ padding:12, color:'#4a5568' }}>{u.role==='admin' ? 'Todos los locales' : (loc?.name || '-')}</td>
                    <td style={{ padding:12 }}>
                      <div style={{ display:'flex', gap:8 }}>
                        <button title="Editar" style={{ padding:'6px 10px', background:'#f7fafc', border:'none', borderRadius:6, cursor:'pointer', color:'#4a5568' }}><Edit2 size={16} /></button>
                        <button title="Eliminar" onClick={()=>handleDelete(u.id)} style={{ padding:'6px 10px', background:'#fee', border:'none', borderRadius:6, cursor:'pointer', color:'#e53e3e' }}><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div style={{ background:'#fff', border:'1px solid #e2e8f0', borderRadius:12, boxShadow:'0 2px 8px rgba(0,0,0,0.06)', padding:16 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
            <ShieldCheck size={18} color={orange} />
            <div style={{ fontWeight:800 }}>Permisos de rol</div>
          </div>
          <div style={{ marginBottom:12 }}>
            <div style={{ fontWeight:700, color:'#1a202c' }}>Admin</div>
            <ul style={{ color:'#374151', fontSize:13, marginTop:6 }}>
              <li>Gestiona todos los usuarios y roles</li>
              <li>Ver/editar inventario de todos los locales</li>
              <li>Acceso a reportes financieros y auditorías</li>
            </ul>
          </div>
          <div>
            <div style={{ fontWeight:700, color:'#1a202c' }}>Personal de tienda</div>
            <ul style={{ color:'#374151', fontSize:13, marginTop:6 }}>
              <li>Gestiona inventario en su local asignado</li>
              <li>No puede modificar ajustes del sistema</li>
              <li>Sin acceso a datos de otros locales</li>
            </ul>
          </div>
        </div>
      </div>

      {showCreate && <CreateUserModal onClose={()=>setShowCreate(false)} />}
    </div>
  );
}
