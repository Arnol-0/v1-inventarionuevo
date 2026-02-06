import React, { useState } from 'react';
import { Package, Eye, EyeOff, IdCard } from 'lucide-react';
import { useInventory } from '../context/InventoryContext';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const { data, login } = useInventory();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const user = data.users.find(u => u.email === email && u.password === password);
    if (user) {
      login(user.id);
      navigate('/');
    } else {
      setError('Credenciales inválidas');
    }
  };

  return (
    <div className="login-grid" style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1.2fr 1fr' }}>
      <style>{`
        @keyframes slideInLeft { from { transform: translateX(-20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes fadeInUp { from { transform: translateY(8px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .hero { background: linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%); position: relative; overflow: hidden; }
        .hero::after { content: ''; position: absolute; inset: 0; background-image: linear-gradient(0deg, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px); background-size: 40px 40px; opacity: 0.6; }
        .card { display:flex; align-items:center; justify-content:center; padding: 32px; }
        .panel { width: 100%; max-width: 420px; animation: fadeInUp 600ms ease both; }
  .field { display:block; width:100%; padding:12px 16px; border:1px solid #e2e8f0; border-radius:10px; outline:none; transition: box-shadow .2s, border-color .2s; box-sizing: border-box; }
        .field:focus { border-color: #ff6b35; box-shadow: 0 0 0 4px #fff1ec; }
        .btn { display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:12px 14px; border:none; border-radius:10px; font-weight:800; cursor:pointer; }
        .btn-primary { background: linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%); color:#fff; box-shadow: 0 10px 20px rgba(255,107,53,.25); }
        .btn-ghost { background:#fff; color:#ff6b35; border:1px solid #ff6b35; }
        .btn-alt { background:#fff; border:1px solid #e2e8f0; }
        @media (max-width: 900px) { .card { padding: 20px; } }
        @media (max-width: 820px) { 
          body .login-grid { grid-template-columns: 1fr; }
          .hero { display:none; }
        }
      `}</style>

      {/* Left hero */}
      <div className="hero" style={{ padding: 32 }}>
        <div style={{ display:'flex', alignItems:'center', gap:12, animation: 'slideInLeft 500ms ease both' }}> 
          <div style={{ background:'rgba(255,255,255,0.25)', padding:10, borderRadius:12 }}> 
            <Package size={22} color="#fff" />
          </div>
          <div style={{ color:'#fff', fontWeight:800 }}>LogiTrack Pro</div>
        </div>
        <div style={{ marginTop: 80, maxWidth: 520, color:'#fff', animation: 'slideInLeft 700ms ease both' }}>
          <h1 style={{ fontSize: 32, lineHeight: 1.2, margin:0 }}>Optimiza tu cadena de
            <br /> suministro global con precisión.</h1>
          <p style={{ marginTop:16, opacity:0.9 }}>Gestión de productos multi‑localización con seguimiento en tiempo real, alertas inteligentes de vencimiento e integraciones logísticas.</p>
        </div>
        <div style={{ position:'absolute', bottom: 16, left: 24, right: 24, display:'flex', gap:24, color:'#fff', opacity:0.9 }}>
          <span>© 2024 LogiTrack Pro</span>
          <span>Centro de ayuda</span>
          <span>Privacidad</span>
        </div>
      </div>

      {/* Right panel */}
      <div className="card">
        <div className="panel">
          <div style={{ marginBottom: 18 }}>
            <h2 style={{ margin:0, fontSize:24, fontWeight:800 }}>Bienvenido de nuevo</h2>
            <p style={{ margin:'6px 0 0', color:'#64748b' }}>Potencia la gestión de tu inventario</p>
          </div>

          <form onSubmit={handleLogin}>
            <label style={{ display:'block', fontSize:12, fontWeight:700, color:'#64748b' }}>Correo electrónico</label>
            <input className="field" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="nombre@empresa.com" />

            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:14 }}>
              <label style={{ fontSize:12, fontWeight:700, color:'#64748b' }}>Contraseña</label>
              <button type="button" style={{ background:'none', border:'none', color:'#fb7a44', fontSize:12, cursor:'pointer' }}>¿Olvidaste tu contraseña?</button>
            </div>
            <div style={{ position:'relative' }}>
              <input className="field" type={showPassword ? 'text' : 'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Ingresa tu contraseña" style={{ paddingRight:44 }} />
              <button type="button" onClick={()=>setShowPassword(!showPassword)} style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color:'#64748b', cursor:'pointer' }}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <label style={{ display:'flex', alignItems:'center', gap:8, marginTop:12, color:'#64748b' }}>
              <input type="checkbox" /> Recordar este dispositivo
            </label>

            {error && <div style={{ background:'#fee', border:'1px solid #fcc', color:'#c33', padding:12, borderRadius:8, marginTop:14 }}>{error}</div>}

            <button type="submit" className="btn btn-primary" style={{ width:'100%', marginTop:14 }}>Iniciar sesión</button>

            <div style={{ display:'flex', alignItems:'center', gap:12, margin:'18px 0' }}>
              <div style={{ height:1, background:'#e2e8f0', flex:1 }} />
              <span style={{ fontSize:11, color:'#94a3b8', letterSpacing:1 }}>ACCESO ALTERNATIVO</span>
              <div style={{ height:1, background:'#e2e8f0', flex:1 }} />
            </div>

            <div style={{ display:'flex', gap:12 }}>
              <button type="button" className="btn btn-alt" style={{ flex:1 }}>
                <svg width="18" height="18" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" style={{ marginRight:6 }}>
                  <path fill="#EA4335" d="M24 9.5c3.6 0 6.8 1.3 9.4 3.4l7-7C35.9 1.7 30.2 0 24 0 14.6 0 6.3 4.9 1.9 12l8.2 6.4C12.3 13.3 17.7 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.1 24.5c0-1.7-.2-3.4-.6-5H24v9.5h12.4c-.5 2.8-2.1 5.1-4.5 6.7l7.3 5.7c4.3-4 7-9.9 7-16.9z"/>
                  <path fill="#FBBC05" d="M10.1 28.4c-1-3-1-6.2 0-9.1L1.9 12C-1.2 17.4-1.2 24.6 1.9 30l8.2-1.6z"/>
                  <path fill="#34A853" d="M24 48c6.1 0 11.8-2.3 16.1-6.3l-7.3-5.7c-2.1 1.4-4.7 2.2-7.5 2.2-6.3 0-11.7-3.9-13.9-9.4L1.9 30C6.3 38.1 14.6 43 24 43c0 0 0 0 0 0z"/>
                </svg>
                Google
              </button>
              <button type="button" className="btn btn-alt" style={{ flex:1 }}>
                <IdCard size={18} /> SSO
              </button>
            </div>

            <p style={{ textAlign:'center', marginTop:18, color:'#64748b', fontSize:13 }}>
              ¿No tienes una cuenta? <span style={{ color:'#fb7a44', cursor:'pointer' }}>Contactar ventas</span>
            </p>

            <div style={{ marginTop: 12, padding: 12, background: '#f7fafc', borderRadius: 8, fontSize: 13, color: '#4a5568' }}>
              <strong style={{ display: 'block', marginBottom: 6, color: '#2d3748' }}>Credenciales de prueba:</strong>
              <div><strong>Admin:</strong> admin@inventory.com / admin123</div>
              <div><strong>Usuario:</strong> store1@inventory.com / store123</div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
