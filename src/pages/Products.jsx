import React, { useMemo, useState } from 'react';
import { useInventory, getExpiryStatus, generateId } from '../context/InventoryContext';
import { Edit2, Trash2, Plus } from 'lucide-react';

function StatusPill({ status }){
  const map = {
    expired: { bg: '#fee2e2', color: '#b91c1c', text: 'Vencido' },
    critical: { bg: '#ffedd5', color: '#c2410c', text: 'Por vencer (7 días)' },
    warning: { bg: '#fef3c7', color: '#a16207', text: 'Por vencer (30 días)' },
    good: { bg: '#dcfce7', color: '#166534', text: 'OK' },
    none: { bg: '#e5e7eb', color: '#374151', text: 'N/A' },
  };
  const cfg = map[status] || map.none;
  return <span style={{ background: cfg.bg, color: cfg.color, padding: '4px 8px', borderRadius: 999, fontSize: 12, fontWeight: 700 }}>{cfg.text}</span>;
}

function ProductsTable({ locationId }){
  const { data, setData } = useInventory();
  const location = data.locations.find(l => l.id === locationId);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [expiry, setExpiry] = useState('all');
  const [showCreate, setShowCreate] = useState(false);

  const products = useMemo(() => {
    let list = data.products.filter(p => p.locationId === locationId);
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(p => `${p.name} ${p.sku}`.toLowerCase().includes(q));
    }
    if (category !== 'all') list = list.filter(p => p.category === category);
    if (expiry !== 'all') list = list.filter(p => getExpiryStatus(p.expiryDate) === expiry);
    return list;
  }, [data.products, locationId, query, category, expiry]);

  const handleDelete = (id) => {
    if (!window.confirm('¿Eliminar este producto?')) return;
    setData(prev => ({ ...prev, products: prev.products.filter(p => p.id !== id) }));
  };

  function CreateProductModal({ onClose }){
    const [name, setName] = useState('');
    const [sku, setSku] = useState('');
    const [cat, setCat] = useState(data.categories[0] || '');
    const [expiryDate, setExpiryDate] = useState('');
    const [quantity, setQuantity] = useState('');
    const orange = '#ff6b35';

    const canSubmit = name && sku && cat && Number(quantity) > 0;

    const handleCreate = () => {
      if (!canSubmit) return;
      const product = {
        id: generateId(),
        name,
        sku,
        category: cat,
        expiryDate: expiryDate ? expiryDate : null,
        quantity: Number(quantity),
        locationId
      };
      setData(prev => ({ ...prev, products: [product, ...prev.products] }));
      onClose();
    };

    return (
      <div style={{ position:'fixed', inset:0, background:'rgba(17,24,39,0.55)', backdropFilter:'blur(2px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000 }}>
        <div style={{ background:'#fff', width:'min(92vw, 720px)', borderRadius:16, padding:22, boxShadow:'0 24px 80px rgba(0,0,0,0.35)', border:'1px solid #e2e8f0' }}>
          <style>{`
            .prod-field, .prod-select { width:100%; height:42px; padding:10px 12px; border:1px solid #e2e8f0; border-radius:10px; font-size:14px; box-sizing:border-box; background:#fff; }
            .prod-select { appearance:none; -webkit-appearance:none; -moz-appearance:none; padding-right:34px; }
            .prod-field::placeholder { color:#94a3b8; }
            .prod-field:focus, .prod-select:focus { border-color:${orange}; box-shadow:0 0 0 3px rgba(255,107,53,0.15); outline:none; }
            .prod-label { display:block; font-weight:700; color:#374151; margin-bottom:8px; }
          `}</style>
          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
            <div style={{ width:4, height:24, background:orange, borderRadius:8 }} />
            <h3 style={{ margin:0, fontSize:20, fontWeight:800, color:'#0f172a' }}>Nuevo Producto</h3>
          </div>
          <p style={{ marginTop:0, marginBottom:16, color:'#64748b' }}>Agregar producto para: <strong>{location?.name}</strong></p>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
            <div>
              <label className="prod-label">Nombre</label>
              <input className="prod-field" placeholder="Ej. Café Premium" value={name} onChange={e=>setName(e.target.value)} />
            </div>
            <div>
              <label className="prod-label">SKU</label>
              <input className="prod-field" placeholder="SKU-0001" value={sku} onChange={e=>setSku(e.target.value)} />
            </div>
            <div>
              <label className="prod-label">Categoría</label>
              <select className="prod-select" value={cat} onChange={e=>setCat(e.target.value)}>
                {data.categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="prod-label">Fecha de vencimiento</label>
              <input className="prod-field" type="date" value={expiryDate} onChange={e=>setExpiryDate(e.target.value)} />
            </div>
            <div>
              <label className="prod-label">Cantidad</label>
              <input className="prod-field" type="number" min="0" placeholder="0" value={quantity} onChange={e=>setQuantity(e.target.value)} />
            </div>
            <div>
              <label className="prod-label">Local</label>
              <input className="prod-field" value={location?.name || ''} readOnly />
            </div>
          </div>

          <div style={{ height:1, background:'#f1f5f9', margin:'16px 0' }} />

          <div style={{ display:'flex', justifyContent:'flex-end', gap:10 }}>
            <button className="btn" onClick={onClose}>Cancelar</button>
            <button className="btn btn-primary" onClick={handleCreate} disabled={!canSubmit} style={{ background: 'linear-gradient(90deg,#ff6b35,#ff8c42)' }}>Guardar</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background:'#fff', border:'1px solid #e2e8f0', borderRadius:12, boxShadow:'0 2px 8px rgba(0,0,0,0.06)', overflow:'hidden' }}>
      <div style={{ padding:16, borderBottom:'1px solid #f1f5f9', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div>
          <h3 style={{margin:0, fontSize:16, fontWeight:800}}>{location?.name}</h3>
          <div style={{fontSize:12, color:'#718096'}}>Estado: {location?.status === 'active' ? 'Activo' : 'Inactivo'}</div>
        </div>
        <div style={{ display:'flex', gap:8, alignItems:'center' }}>
          <input className="input" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar por nombre o SKU" style={{ width:260 }} />
          <select className="select" value={category} onChange={e=>setCategory(e.target.value)}>
            <option value="all">Todas las categorías</option>
            {data.categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select className="select" value={expiry} onChange={e=>setExpiry(e.target.value)}>
            <option value="all">Estado de vencimiento</option>
            <option value="good">OK</option>
            <option value="warning">Por vencer (30)</option>
            <option value="critical">Por vencer (7)</option>
            <option value="expired">Vencido</option>
            <option value="none">N/A</option>
          </select>
          <button onClick={()=>setShowCreate(true)} style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'10px 14px', background:'linear-gradient(90deg,#ff6b35,#ff8c42)', color:'#fff', border:'none', borderRadius:12, fontWeight:800, boxShadow:'0 8px 20px rgba(255,107,53,0.35)' }}>
            <Plus size={18} color="#fff" />
            Nuevo Producto
          </button>
        </div>
      </div>

      <table style={{ width:'100%', fontSize:14 }}>
        <thead>
          <tr style={{ background:'#f7fafc', borderBottom:'2px solid #e2e8f0' }}>
            <th style={{ padding:12, textAlign:'left', color:'#718096', fontSize:12, fontWeight:700, textTransform:'uppercase' }}>Producto</th>
            <th style={{ padding:12, textAlign:'left', color:'#718096', fontSize:12, fontWeight:700, textTransform:'uppercase' }}>Categoría</th>
            <th style={{ padding:12, textAlign:'left', color:'#718096', fontSize:12, fontWeight:700, textTransform:'uppercase' }}>Vence</th>
            <th style={{ padding:12, textAlign:'left', color:'#718096', fontSize:12, fontWeight:700, textTransform:'uppercase' }}>Cantidad</th>
            <th style={{ padding:12, textAlign:'left', color:'#718096', fontSize:12, fontWeight:700, textTransform:'uppercase' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => {
            const st = getExpiryStatus(p.expiryDate);
            return (
              <tr key={p.id} style={{ borderBottom:'1px solid #e2e8f0' }}>
                <td style={{ padding:12 }}>
                  <div style={{ fontWeight:700, color:'#1a202c' }}>{p.name}</div>
                  <div style={{ fontSize:12, color:'#718096' }}>SKU: {p.sku}</div>
                </td>
                <td style={{ padding:12 }}>
                  <span style={{ background:'#eef2ff', color:'#3730a3', padding:'4px 8px', borderRadius:999, fontSize:12 }}>{p.category}</span>
                </td>
                <td style={{ padding:12, display:'flex', alignItems:'center', gap:8 }}>
                  <StatusPill status={st} />
                  <span style={{ color:'#4b5563' }}>{p.expiryDate ? new Date(p.expiryDate).toLocaleDateString('es-ES', { day:'2-digit', month:'short', year:'numeric' }) : 'N/A'}</span>
                </td>
                <td style={{ padding:12, color:'#1f2937' }}>{p.quantity.toLocaleString('es-ES')} unidades</td>
                <td style={{ padding:12 }}>
                  <div style={{ display:'flex', gap:8 }}>
                    <button title="Editar" style={{ padding:'6px 10px', background:'#f7fafc', border:'none', borderRadius:6, cursor:'pointer', color:'#4a5568' }}>
                      <Edit2 size={16} />
                    </button>
                    <button title="Eliminar" onClick={()=>handleDelete(p.id)} style={{ padding:'6px 10px', background:'#fee', border:'none', borderRadius:6, cursor:'pointer', color:'#e53e3e' }}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {products.length === 0 && (
        <div style={{ padding:16, color:'#6b7280' }}>No hay productos que coincidan con los filtros.</div>
      )}

      {showCreate && <CreateProductModal onClose={()=>setShowCreate(false)} />}
    </div>
  );
}

export default function Products(){
  const { data, currentUser } = useInventory();
  const isAdmin = currentUser?.role === 'admin';

  const userLocationId = currentUser?.locationId || data.locations[0]?.id;

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
        <div>
          <h1 style={{ margin:0, fontSize:24, fontWeight:800, color:'#1a202c' }}>Productos</h1>
          <p style={{ margin:0, color:'#718096' }}>{isAdmin ? 'Listado por local (administrador)' : 'Productos del local asignado'}</p>
        </div>
      </div>

      {isAdmin ? (
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
          {data.locations.map(l => (
            <ProductsTable key={l.id} locationId={l.id} />
          ))}
        </div>
      ) : (
        <ProductsTable locationId={userLocationId} />
      )}
    </div>
  );
}
