import React from 'react';

export default function ChartCard({ title, right, children }){
  return (
    <div style={{ background: 'white', padding: 24, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        {typeof title === 'string' ? (
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>{title}</h3>
        ) : (
          title
        )}
        {right}
      </div>
      {children}
    </div>
  );
}
