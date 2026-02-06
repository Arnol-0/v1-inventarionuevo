import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { ShieldCheck, Mail, BellRing, Settings as Gear, Info } from 'lucide-react';

export default function EmailAlerts(){
  const { data, currentUser, updateAlertsGlobal, updateLocationAlert } = useInventory();
  const isAdmin = currentUser?.role === 'admin';

  const locations = data.locations || [];
  // Evitar conflicto con el global setInterval: usar nombres específicos
  const [alertInterval, setAlertInterval] = useState(data.alerts?.globalInterval || 'standard');
  const [locState, setLocState] = useState(() => {
    const acc = {};
    locations.forEach(loc => {
      const cfg = data.alerts?.locationAlerts?.[loc.id] || { enabled: false, email: '', frequency: 'daily' };
      acc[loc.id] = { ...cfg };
    });
    return acc;
  });

  const orange = '#ff6b35';
  const orangeLight = '#fff5f0';
  const chipBase = { display:'flex', alignItems:'center', gap:10, padding:'14px 16px', borderRadius:12, border:'1px solid #e2e8f0', cursor:'pointer', flex:1 };

  const saveGlobal = () => updateAlertsGlobal(alertInterval);
  const saveLocation = (locId) => updateLocationAlert(locId, locState[locId]);
  const saveAll = () => { saveGlobal(); locations.forEach(l => saveLocation(l.id)); };

  return (
    isAdmin ? (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <button onClick={saveAll} className="btn btn-primary" style={{ borderRadius:10 }}>
          <ShieldCheck size={18} color="#fff" /> Guardar cambios
        </button>
        <button onClick={() => alert('Se envió un correo de prueba a los destinatarios configurados.')} className="btn" style={{ color: orange, borderColor: orange, borderRadius:10 }}>
          <BellRing size={18} color={orange} /> Enviar correo de prueba
        </button>
      </div>

      <div style={{ background:'#fff', border:'1px solid #e2e8f0', borderRadius:12, boxShadow:'0 2px 8px rgba(0,0,0,0.06)', marginBottom:16 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10, padding:16, borderBottom:'1px solid #f1f5f9' }}>
          <ShieldCheck size={20} color={orange} />
          <div>
            <div style={{ fontWeight:800, color:'#1a202c' }}>Intervalos de alerta de vencimiento</div>
            <div style={{ color:'#718096', fontSize:13 }}>Seleccione cuándo recibir alertas antes de que un producto llegue a su fecha de vencimiento.</div>
          </div>
        </div>
        <div style={{ padding:16, display:'flex', gap:12 }}>
          <div onClick={() => setAlertInterval('standard')} style={{ ...chipBase, background: alertInterval==='standard' ? orangeLight : '#fff', border: alertInterval==='standard' ? `1px solid ${orange}` : chipBase.border }}>
            <div style={{ width:16, height:16, borderRadius:999, border: `2px solid ${alertInterval==='standard'?orange:'#cbd5e0'}`, background: alertInterval==='standard'?orange:'transparent' }} />
            <div>
              <div style={{ fontWeight:800, color: alertInterval==='standard' ? orange : '#1a202c' }}>Estándar</div>
              <div style={{ color:'#718096', fontSize:12 }}>7 días de antelación</div>
            </div>
          </div>
          <div onClick={() => setAlertInterval('extended')} style={{ ...chipBase, background: alertInterval==='extended' ? orangeLight : '#fff', border: alertInterval==='extended' ? `1px solid ${orange}` : chipBase.border }}>
            <div style={{ width:16, height:16, borderRadius:999, border: `2px solid ${alertInterval==='extended'?orange:'#cbd5e0'}`, background: alertInterval==='extended'?orange:'transparent' }} />
            <div>
              <div style={{ fontWeight:800, color: alertInterval==='extended' ? orange : '#1a202c' }}>Extendido</div>
              <div style={{ color:'#718096', fontSize:12 }}>15 días de antelación</div>
            </div>
          </div>
          <div onClick={() => setAlertInterval('critical')} style={{ ...chipBase, background: alertInterval==='critical' ? orangeLight : '#fff', border: alertInterval==='critical' ? `1px solid ${orange}` : chipBase.border }}>
            <div style={{ width:16, height:16, borderRadius:999, border: `2px solid ${alertInterval==='critical'?orange:'#cbd5e0'}`, background: alertInterval==='critical'?orange:'transparent' }} />
            <div>
              <div style={{ fontWeight:800, color: alertInterval==='critical' ? orange : '#1a202c' }}>Crítico</div>
              <div style={{ color:'#718096', fontSize:12 }}>30 días de antelación</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ background:'#fff', border:'1px solid #e2e8f0', borderRadius:12, boxShadow:'0 2px 8px rgba(0,0,0,0.06)' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:16, borderBottom:'1px solid #f1f5f9' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <Mail size={20} color={orange} />
            <div style={{ fontWeight:800, color:'#1a202c' }}>Alertas específicas por local</div>
          </div>
          <span style={{ background:'#ECFDF5', color:'#10B981', border:'1px solid #D1FAE5', fontSize:12, padding:'6px 10px', borderRadius:999 }}>• Sistema activo</span>
        </div>

        {locations.map(loc => {
          const cfg = locState[loc.id];
          return (
            <div key={loc.id} style={{ display:'grid', gridTemplateColumns:'auto 1.6fr 1.6fr 1fr auto', alignItems:'center', gap:12, padding:16, borderBottom:'1px solid #f1f5f9' }}>
              <div>
                <div onClick={() => setLocState(prev => ({ ...prev, [loc.id]: { ...prev[loc.id], enabled: !prev[loc.id].enabled } }))} style={{ width:42, height:24, borderRadius:999, background: cfg.enabled ? orange : '#e5e7eb', position:'relative', cursor:'pointer' }}>
                  <div style={{ width:20, height:20, background:'#fff', borderRadius:999, position:'absolute', top:2, left: cfg.enabled ? 20 : 2, boxShadow:'0 1px 3px rgba(0,0,0,0.2)' }} />
                </div>
              </div>
              <div>
                <div style={{ fontWeight:800, color:'#1a202c' }}>{loc.name}</div>
                <div style={{ color:'#718096', fontSize:12 }}>{loc.city || '—'}</div>
              </div>
              <div>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <Mail size={16} color="#6b7280" />
                  <input className="input" type="text" value={cfg.email} onChange={(e)=> setLocState(prev => ({ ...prev, [loc.id]: { ...prev[loc.id], email: e.target.value } }))} placeholder="Agregar correo…" />
                </div>
              </div>
              <div>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', background:'#fff' }}>
                  <select className="select" value={cfg.frequency} onChange={(e)=> setLocState(prev => ({ ...prev, [loc.id]: { ...prev[loc.id], frequency: e.target.value } }))}>
                    <option value="daily">Diario</option>
                    <option value="weekly">Semanal</option>
                    <option value="monthly">Mensual</option>
                  </select>
                </div>
              </div>
              <div>
                <button onClick={() => saveLocation(loc.id)} title="Guardar" className="btn" style={{ borderRadius:10 }}>
                  <Gear size={16} color="#6b7280" />
                </button>
              </div>
            </div>
          );
        })}

        <div style={{ padding:16, background:'#F1F5F9', display:'flex', alignItems:'center', gap:10, borderBottomLeftRadius:12, borderBottomRightRadius:12 }}>
          <div style={{ background:'#E0F2FE', borderRadius:999, width:28, height:28, display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Info size={16} color="#0284C7" />
          </div>
          <div style={{ fontSize:13, color:'#334155' }}>
            Consejo: puede añadir múltiples correos separados por coma. Los informes automáticos se envían a las 06:00 AM UTC en sus fechas programadas.
          </div>
        </div>
      </div>
    </div>
    ) : (
      <div style={{ padding: 24 }}>
        <div style={{ background: '#FFF7ED', border: '1px solid #FED7AA', color: '#9A3412', borderRadius: 12, padding: 16 }}>
          Solo los administradores pueden acceder a esta página.
        </div>
      </div>
    )
  );
}
