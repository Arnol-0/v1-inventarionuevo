import React, { useMemo, useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { LogOut, ShieldCheck, Mail, KeyRound, CheckCircle2, Sun, Moon } from 'lucide-react';

export default function Settings(){
  const { currentUser, logout, updateUser, data, theme, toggleTheme } = useInventory();
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(currentUser?.twoFactorEnabled || false);
  const [twoFactorMethod, setTwoFactorMethod] = useState(currentUser?.twoFactorMethod || 'email');
  const [emailNotifications, setEmailNotifications] = useState(currentUser?.emailNotifications ?? true);
  const [weeklyReports, setWeeklyReports] = useState(currentUser?.weeklyReports ?? false);

  // Change password state
  const [mode, setMode] = useState('old-password'); // 'old-password' | 'email-code'
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNew, setConfirmNew] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [msg, setMsg] = useState('');

  const canSubmit = useMemo(() => {
    if (!newPassword || newPassword.length < 8 || newPassword !== confirmNew) return false;
    if (mode === 'old-password') return !!oldPassword;
    if (mode === 'email-code') return codeSent && !!codeInput && codeInput === generatedCode;
    return false;
  }, [mode, oldPassword, newPassword, confirmNew, codeSent, codeInput, generatedCode]);

  const handleSaveSecurity = () => {
    if (!currentUser) return;
    updateUser(currentUser.id, { twoFactorEnabled, twoFactorMethod });
    setMsg('Preferencias de seguridad guardadas.');
  };

  const handleSaveNotifications = () => {
    if (!currentUser) return;
    updateUser(currentUser.id, { emailNotifications, weeklyReports });
    setMsg('Preferencias de notificaciones guardadas.');
  };

  const handleSendCode = () => {
    const code = String(Math.floor(100000 + Math.random()*900000));
    setGeneratedCode(code);
    setCodeSent(true);
    setMsg(`Se envió un código a ${currentUser?.email}. Código demo: ${code}`);
  };

  const handleChangePassword = () => {
    if (!currentUser) return;
    if (newPassword !== confirmNew) { setMsg('Las contraseñas no coinciden.'); return; }
  if (newPassword.length < 8) { setMsg('La nueva contraseña debe tener al menos 8 caracteres.'); return; }
    if (mode === 'old-password') {
      const real = data.users.find(u=>u.id===currentUser.id)?.password;
      if (oldPassword !== real) { setMsg('La contraseña actual es incorrecta.'); return; }
    } else {
      if (!codeSent || codeInput !== generatedCode) { setMsg('Código de verificación inválido.'); return; }
    }
    updateUser(currentUser.id, { password: newPassword });
    setOldPassword(''); setNewPassword(''); setConfirmNew(''); setCodeInput(''); setGeneratedCode(''); setCodeSent(false);
    setMsg('Contraseña actualizada correctamente.');
  };

  const accent = '#ff6b35';
  const isDark = theme === 'dark';
  const pageText = isDark ? '#e5e7eb' : '#1a202c';
  const muted = isDark ? '#94a3b8' : '#718096';
  const cardBg = isDark ? '#111827' : 'white';
  const cardBorder = isDark ? '#1f2937' : '#e2e8f0';
  const chipBg = isDark ? '#0f172a' : '#fff5f0';
  const cardStyle = { background: cardBg, color: pageText, padding:16, borderRadius:12, boxShadow:'0 1px 4px rgba(0,0,0,0.06)', border:`1px solid ${cardBorder}` };

  return (
    <div style={{ maxWidth: 760, margin: '24px auto' }}>
      <style>{`
        .settings-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        @media (max-width: 768px) { .settings-grid-2 { grid-template-columns: 1fr; } }
        .settings-input { width: 100%; padding: 10px; border: 1px solid ${cardBorder}; background: ${isDark ? '#0f172a' : 'white'}; color: ${pageText}; border-radius: 8px; box-sizing: border-box; }
        .settings-input::placeholder { color: ${muted}; }
      `}</style>
      <h1 style={{marginTop:0, fontSize:28, color: pageText}}>Configuración</h1>
      <p style={{ color: muted }}>Administra tu cuenta, seguridad y notificaciones de inventario.</p>

      {/* Seguridad / 2FA */}
      <section style={{...cardStyle, marginBottom:16}}>
        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
          <div style={{display:'flex', alignItems:'center', gap:8}}>
            <div style={{background: chipBg, borderRadius:8, padding:8}}><ShieldCheck size={18} color={accent} /></div>
            <div>
              <h2 style={{margin:0, fontSize:18, color: pageText}}>Seguridad y Verificación</h2>
              <p style={{margin:'6px 0 0', color: muted, fontSize:13}}>Verificación en dos pasos (2FA). Añade una capa extra de seguridad a tu cuenta.</p>
            </div>
          </div>
          <div onClick={()=>setTwoFactorEnabled(v=>!v)} style={{ width:44, height:24, borderRadius:999, background: twoFactorEnabled ? accent : '#e5e7eb', position:'relative', cursor:'pointer' }}>
            <div style={{ width:20, height:20, background:'#fff', borderRadius:999, position:'absolute', top:2, left: twoFactorEnabled ? 22 : 2, boxShadow:'0 1px 3px rgba(0,0,0,0.2)' }} />
          </div>
        </div>
        <div style={{display:'flex', alignItems:'center', gap:12, marginTop:12}}>
          <span style={{ color: isDark ? '#cbd5e1' : '#4a5568', fontSize:13 }}>Método de verificación</span>
          <select disabled={!twoFactorEnabled} value={twoFactorMethod} onChange={e=>setTwoFactorMethod(e.target.value)} style={{padding:'8px 10px', border:`1px solid ${cardBorder}`, background: isDark ? '#0f172a' : 'white', color: pageText, borderRadius:8}}>
            <option value="email">Código por correo electrónico</option>
            <option value="app">App autenticadora</option>
            <option value="sms">SMS</option>
          </select>
          <button onClick={handleSaveSecurity} style={{marginLeft:'auto', padding:'8px 12px', background:accent, color:'white', border:'none', borderRadius:8, fontWeight:700}}>Guardar seguridad</button>
        </div>
      </section>

      {/* Notificaciones por correo */}
      <section style={{...cardStyle, marginBottom:16}}>
        <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:8}}>
          <div style={{background: chipBg, borderRadius:8, padding:8}}><Mail size={18} color={accent} /></div>
          <h2 style={{margin:0, fontSize:18, color: pageText}}>Notificaciones por correo</h2>
        </div>
        <label style={{display:'flex', alignItems:'center', gap:8}}>
          <input type="checkbox" checked={emailNotifications} onChange={e=>setEmailNotifications(e.target.checked)} />
          Recibir alertas de bajo inventario
        </label>
        <p style={{margin:'6px 0 12px', color: muted, fontSize:13}}>Te avisaremos cuando un producto esté por debajo del stock mínimo.</p>
        <hr style={{border:'none', borderTop:`1px solid ${isDark ? '#1f2937' : '#f1f5f9'}`, margin:'8px 0 12px'}} />
        <label style={{display:'flex', alignItems:'center', gap:8}}>
          <input type="checkbox" checked={weeklyReports} onChange={e=>setWeeklyReports(e.target.checked)} />
          Reportes semanales de actividad
        </label>
        <p style={{margin:'6px 0', color: muted, fontSize:13}}>Resumen de movimientos en todas las ubicaciones cada lunes.</p>
        <button onClick={handleSaveNotifications} style={{marginTop:12, padding:'8px 12px', background:accent, color:'white', border:'none', borderRadius:8, fontWeight:700}}>Guardar notificaciones</button>
      </section>

      {/* Cambiar contraseña */}
      <section style={{...cardStyle, marginBottom:16}}>
        <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:8}}>
          <KeyRound size={18} color={isDark ? '#cbd5e1' : '#4a5568'} />
          <h2 style={{margin:0, fontSize:18, color: pageText}}>Cambiar contraseña</h2>
        </div>
        <div style={{display:'flex', alignItems:'center', gap:12, marginBottom:8}}>
          <span style={{ color: isDark ? '#cbd5e1' : '#4a5568', fontSize:13 }}>Método de validación</span>
        </div>
        <div style={{display:'flex', gap:12, marginBottom:12}}>
          <label style={{display:'flex', alignItems:'center', gap:6}}>
            <input type="radio" name="mode" value="old-password" checked={mode==='old-password'} onChange={()=>setMode('old-password')} /> Validar con contraseña actual
          </label>
          <label style={{display:'flex', alignItems:'center', gap:6}}>
            <input type="radio" name="mode" value="email-code" checked={mode==='email-code'} onChange={()=>setMode('email-code')} /> Validar con verificación por correo
          </label>
        </div>

        {mode==='old-password' && (
          <div style={{marginBottom:12}}>
            <label style={{display:'block', marginBottom:6}}>Contraseña actual</label>
            <input className="settings-input" type="password" value={oldPassword} onChange={e=>setOldPassword(e.target.value)} />
          </div>
        )}

        {mode==='email-code' && (
          <div style={{marginBottom:12}}>
            <p style={{marginTop:0}}>Te enviaremos un código de verificación a <b>{currentUser?.email}</b>.</p>
            <div style={{display:'flex', gap:8}}>
              <button disabled={codeSent} onClick={handleSendCode} style={{padding:'8px 12px', border:`1px solid ${cardBorder}`, borderRadius:8, background: isDark ? '#0f172a' : 'white', color: pageText}}>Enviar código</button>
              {codeSent && <span style={{display:'inline-flex', alignItems:'center', gap:6, color:'#2f855a'}}><CheckCircle2 size={16} /> Código enviado</span>}
            </div>
            {codeSent && (
              <div style={{marginTop:12}}>
                <label style={{display:'block', marginBottom:6}}>Código de verificación</label>
                <input className="settings-input" value={codeInput} onChange={e=>setCodeInput(e.target.value)} />
              </div>
            )}
          </div>
        )}

        <div className="settings-grid-2">
          <div>
            <label style={{display:'block', marginBottom:6}}>Nueva contraseña</label>
            <input className="settings-input" type="password" placeholder="Mínimo 8 caracteres" value={newPassword} onChange={e=>setNewPassword(e.target.value)} />
          </div>
          <div>
            <label style={{display:'block', marginBottom:6}}>Confirmar nueva contraseña</label>
            <input className="settings-input" type="password" value={confirmNew} onChange={e=>setConfirmNew(e.target.value)} />
          </div>
        </div>
        <button disabled={!canSubmit} onClick={handleChangePassword} style={{marginTop:12, padding:'10px 14px', background: canSubmit ? accent : '#fed7d7', color: canSubmit ? 'white' : '#742a2a', border:'none', borderRadius:8, fontWeight:800}}>Actualizar contraseña</button>
      </section>

      {/* Cerrar sesión */}
      <section style={{...cardStyle, borderLeft:'4px solid #fca5a5'}}>
        <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:8}}>
          <LogOut size={18} color={isDark ? '#cbd5e1' : '#4a5568'} />
          <h2 style={{margin:0, fontSize:18, color: pageText}}>Cerrar sesión</h2>
        </div>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <p style={{margin:0, color: muted}}>Salir de la cuenta actual en este dispositivo.</p>
          <button onClick={logout} style={{padding:'10px 14px', background:'#1a202c', color:'white', border:'none', borderRadius:8}}>Cerrar sesión</button>
        </div>
      </section>
      
      {msg && <div style={{marginTop:12, padding:12, background:'#fff5f0', border:'1px solid #fde7df', borderRadius:8, color:'#7c2d12'}}>{msg}</div>}

      {/* Footer actions */}
      <div style={{marginTop:24, textAlign:'center'}}>
        <button onClick={toggleTheme} style={{display:'inline-flex', alignItems:'center', gap:8, padding:'8px 12px', background: isDark ? '#0f172a' : 'white', color: isDark ? '#e5e7eb' : '#4a5568', border:`1px solid ${cardBorder}`, borderRadius:999}}>
          {isDark ? <Sun size={16} color="#fbbf24" /> : <Moon size={16} color="#4a5568" />} Cambiar tema
        </button>
        <p style={{marginTop:16, color: muted, fontSize:12}}>© 2024 Product Management System. Todos los derechos reservados.</p>
      </div>
    </div>
  );
}
