import React, { useState } from 'react';
import { useInventory, generateId } from '../context/InventoryContext';
import { Edit2, Trash2, Plus, MapPin } from 'lucide-react';

export default function Locations() {
  const { data, setData } = useInventory();
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAdd = (formData) => {
    const newLocation = {
      id: generateId(),
      name: formData.name,
      code: `LOC-${Math.floor(Math.random() * 90000) + 10000}`,
      status: 'active',
      address: formData.address,
      email: formData.email,
      created: new Date().toISOString().split('T')[0]
    };
    setData({ ...data, locations: [...data.locations, newLocation] });
    setShowAddForm(false);
  };

  const handleDeleteLocation = (id) => {
    if (window.confirm('¿Eliminar este local?')) {
      setData({
        ...data,
        locations: data.locations.filter(l => l.id !== id),
        products: data.products.filter(p => p.locationId !== id),
        users: data.users.map(u => u.locationId === id ? { ...u, locationId: null } : u)
      });
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: '#1a202c' }}>Locales</h1>
          <p style={{ margin: 0, color: '#718096' }}>Administra todos los locales de la red</p>
        </div>
        <button onClick={() => setShowAddForm(true)} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Plus size={18} /> Nuevo Local
        </button>
      </div>

      <div style={{ background: 'white', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
        <table style={{ width: '100%', fontSize: 14 }}>
          <thead>
            <tr style={{ background: '#f7fafc', borderBottom: '2px solid #e2e8f0' }}>
              <th style={{ padding: 16, textAlign: 'left', color: '#718096', fontWeight: 700, fontSize: 12, textTransform: 'uppercase' }}>Nombre</th>
              <th style={{ padding: 16, textAlign: 'left', color: '#718096', fontWeight: 700, fontSize: 12, textTransform: 'uppercase' }}>Código</th>
              <th style={{ padding: 16, textAlign: 'left', color: '#718096', fontWeight: 700, fontSize: 12, textTransform: 'uppercase' }}>Dirección</th>
              <th style={{ padding: 16, textAlign: 'left', color: '#718096', fontWeight: 700, fontSize: 12, textTransform: 'uppercase' }}>Estado</th>
              <th style={{ padding: 16, textAlign: 'left', color: '#718096', fontWeight: 700, fontSize: 12, textTransform: 'uppercase' }}>Email</th>
              <th style={{ padding: 16, textAlign: 'left', color: '#718096', fontWeight: 700, fontSize: 12, textTransform: 'uppercase' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {data.locations.map(location => (
              <tr key={location.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td style={{ padding: 16, fontWeight: 700, color: '#1a202c' }}>{location.name}</td>
                <td style={{ padding: 16, color: '#718096' }}>{location.code}</td>
                <td style={{ padding: 16, color: '#4a5568' }}>{location.address}</td>
                <td style={{ padding: 16 }}>
                  <span style={{ background: location.status === 'active' ? '#c6f6d5' : '#fed7d7', color: location.status === 'active' ? '#22543d' : '#742a2a', padding: '4px 10px', borderRadius: 6, fontSize: 11, fontWeight: 800, textTransform: 'uppercase' }}>
                    {location.status === 'active' ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td style={{ padding: 16, color: '#4a5568' }}>{location.email || '-'}</td>
                <td style={{ padding: 16 }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button title="Editar" style={{ padding: '6px 10px', background: '#f7fafc', border: 'none', borderRadius: 6, cursor: 'pointer', color: '#4a5568' }}>
                      <Edit2 size={16} />
                    </button>
                    <button title="Eliminar" onClick={() => handleDeleteLocation(location.id)} style={{ padding: '6px 10px', background: '#fee', border: 'none', borderRadius: 6, cursor: 'pointer', color: '#e53e3e' }}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddForm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(17,24,39,0.55)', backdropFilter: 'blur(2px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }}>
          <div style={{ background: 'white', borderRadius: 14, maxWidth: 560, width: '100%', padding: 22, boxShadow: '0 24px 80px rgba(0,0,0,0.35)', border: '1px solid #e2e8f0' }}>
            <style>{`
              .loc-field { width:100%; height:42px; padding:10px 12px; border:1px solid #e2e8f0; border-radius:10px; font-size:14px; box-sizing:border-box; background:#fff; }
              .loc-field::placeholder { color:#94a3b8; }
              .loc-field:focus { border-color:#ff6b35; box-shadow:0 0 0 3px rgba(255,107,53,0.15); outline:none; }
              .loc-label { display:block; font-weight:700; color:#374151; margin-bottom:8px; }
              .loc-primary { display:inline-flex; align-items:center; gap:8px; padding:10px 14px; background:linear-gradient(90deg,#ff6b35,#ff8c42); color:#fff; border:none; border-radius:10px; font-weight:800; box-shadow:0 8px 20px rgba(255,107,53,0.30); transition: transform .12s ease, box-shadow .12s ease; }
              .loc-primary:hover { transform: translateY(-1px); box-shadow:0 10px 24px rgba(255,107,53,0.35); }
            `}</style>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:12 }}>
              <div style={{ width:28, height:28, borderRadius:'50%', background:'#fff7ed', display:'flex', alignItems:'center', justifyContent:'center', border:'1px solid #fed7aa' }}>
                <MapPin size={16} color="#fb923c" />
              </div>
              <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0, color:'#0f172a' }}>Agregar Nuevo Local</h2>
            </div>
            <form onSubmit={(e)=>{ e.preventDefault(); handleAdd({ name: e.target.name.value, address: e.target.address.value, email: e.target.email.value }); }}>
              <div style={{ marginBottom: 12 }}>
                <label className="loc-label">Nombre del Local</label>
                <input name="name" required className="loc-field" placeholder="Ej. Sucursal Centro" />
              </div>
              <div style={{ marginBottom: 12 }}>
                <label className="loc-label">Dirección</label>
                <input name="address" required className="loc-field" placeholder="Calle, Número, Ciudad" />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label className="loc-label">Email para Reportes</label>
                <input name="email" type="email" required className="loc-field" placeholder="ejemplo@empresa.com" />
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', alignItems:'center' }}>
                <button type="button" onClick={()=>setShowAddForm(false)} className="btn">Cancelar</button>
                <button type="submit" className="loc-primary">Crear Local</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
