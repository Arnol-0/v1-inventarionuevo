import React, { useMemo, useState } from 'react';
import { useInventory, getExpiryStatus } from '../context/InventoryContext';
import { Package, AlertTriangle, MapPin, X, FileDown, Clock } from 'lucide-react';
import ReactApexChart from 'react-apexcharts';
import ChartCard from '../components/ChartCard';
import * as XLSX from 'xlsx';

const StatCard = ({ title, value, change, icon: Icon }) => (
  <div style={{ background: 'white', padding: 24, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
      <div>
        <div style={{ color: '#718096', fontSize: 12, fontWeight: 700, textTransform: 'uppercase' }}>{title}</div>
        <div style={{ fontSize: 28, fontWeight: 800, color: '#1a202c' }}>{value.toLocaleString()}</div>
      </div>
      <div style={{ background: '#fff5f0', padding: 10, borderRadius: 10 }}>
        <Icon size={22} color={'#ff6b35'} />
      </div>
    </div>
    {change && (
      <div style={{ fontSize: 12, color: '#ff6b35', fontWeight: 700 }}>{change}</div>
    )}
  </div>
);

export default function Dashboard() {
  const { data } = useInventory();
  const allProducts = data.products;
  const totalProducts = allProducts.length;
  const expiringSoon = allProducts.filter(p => ['warning','critical'].includes(getExpiryStatus(p.expiryDate))).length;
  const expired = allProducts.filter(p => getExpiryStatus(p.expiryDate) === 'expired').length;

  const categoryData = {};
  data.categories.forEach(cat => {
    const count = allProducts.filter(p => p.category === cat).length;
    if (count > 0) categoryData[cat] = count;
  });
  const topCategories = Object.entries(categoryData)
    .sort((a,b) => b[1]-a[1])
    .slice(0,4)
    .map(([name,value]) => ({ name, value }));

  const [range, setRange] = useState('30'); // '30' | '7' | 'hoy'
  const trendData = ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'].map(day => ({day, value: Math.floor(Math.random()*500)+300}));
  const monthlyData = useMemo(() => {
    const months = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
    return months.map(m => ({ month: m, value: Math.floor(Math.random()*900)+300 }));
  }, []);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportPeriod, setExportPeriod] = useState('mes'); // 'dia' | 'semana' | 'mes' | 'anio'

  const recentAlerts = allProducts
    .filter(p => ['warning','critical','expired'].includes(getExpiryStatus(p.expiryDate)))
    .sort((a,b) => new Date(a.expiryDate) - new Date(b.expiryDate))
    .slice(0,5);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ margin: 0, fontSize: 28, fontWeight: 800, color: '#1a202c' }}>Vista General del Panel</h2>
        <p style={{ margin: 0, color: '#718096' }}>Seguimiento en tiempo real del inventario y vencimientos en {data.locations.filter(l=>l.status==='active').length} locales activos.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginBottom: 24 }}>
  <StatCard title="Total de Productos" value={totalProducts} change="+5% desde el mes pasado" icon={Package} />
  <StatCard title="Por vencer pronto" value={expiringSoon} change={`+${expiringSoon} artículos desde ayer`} icon={AlertTriangle} />
  <StatCard title="Vencidos" value={expired} change="-10% desde el mes pasado" icon={X} />
  <StatCard title="Locales totales" value={data.locations.length} icon={MapPin} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 24 }}>
        <ChartCard
          title={(
            <div style={{display:'flex', alignItems:'center', gap:8}}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>Tendencias de Inventario</h3>
              <span style={{ display:'inline-flex', alignItems:'center', gap:6, background:'#ECFDF5', color:'#16A34A', border:'1px solid #D1FAE5', padding:'4px 8px', borderRadius:999, fontSize:12, fontWeight:700 }}>↗︎ +12.4%</span>
            </div>
          )}
          right={(
            <div style={{display:'flex', alignItems:'center', gap:8}}>
              <select value={range} onChange={(e)=>setRange(e.target.value)} style={{ padding: '6px 10px', border: '1px solid #e2e8f0', borderRadius: 6 }}>
                <option value="30">Últimos 30 días</option>
                <option value="7">Últimos 7 días</option>
                <option value="hoy">Hoy</option>
              </select>
              <button onClick={() => setExportOpen(true)} style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'8px 12px', background:'#ff6b35', color:'#fff', border:'none', borderRadius:10, fontWeight:700 }}>
                <FileDown size={16} color="#fff" /> Exportar a Excel
              </button>
            </div>
          )}
        >
          {(() => {
            const categories = range === 'hoy'
              ? ['Hoy']
              : (range === '7' ? trendData.slice(0,7) : Array.from({length:30}, (_,i)=>trendData[i%trendData.length])).map(t => t.day);

            const baseData = range === 'hoy'
              ? [Math.floor(Math.random()*900)+300]
              : (range === '7' ? trendData.slice(0,7) : Array.from({length:30}, (_,i)=>trendData[i%trendData.length])).map(t => t.value);

            const series = [
              { name: 'Inventario', data: baseData },
              { name: 'Meta Proyectada', data: baseData.map(v => Math.round(v * 1.05)) }
            ];

            const options = {
              chart: {
                type: 'area',
                animations: {
                  enabled: true,
                  easing: 'easeinout',
                  speed: 800,
                  animateGradually: { enabled: true, delay: 150 },
                  dynamicAnimation: { enabled: true, speed: 350 }
                },
                toolbar: { show: false },
                dropShadow: { enabled: true, enabledOnSeries: [0], top: 2, left: 0, blur: 6, color: '#ff6b35', opacity: 0.25 }
              },
              colors: ['#ff6b35', '#cbd5e1'],
              stroke: { curve: 'smooth', width: 3 },
              dataLabels: { enabled: false },
              fill: {
                type: 'gradient',
                gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.2, opacityFrom: 0.25, opacityTo: 0.05, stops: [0, 100] }
              },
              grid: { borderColor: '#f1f5f9', strokeDashArray: 3 },
              xaxis: {
                categories,
                labels: { style: { colors: Array(categories.length).fill('#718096'), fontSize: '12px' } }
              },
              yaxis: {
                labels: { style: { colors: ['#718096'], fontSize: '12px' } }
              },
              markers: { size: 3, strokeWidth: 2, strokeColors: '#ffffff', hover: { sizeOffset: 2 } },
              tooltip: {
                theme: 'light',
                shared: true,
                y: {
                  formatter: (val) => `${Number(val).toLocaleString()} unidades`
                }
              },
              legend: { show: false }
            };
            return <ReactApexChart options={options} series={series} type="area" height={260} />;
          })()}
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:12}}>
              <div style={{display:'flex', alignItems:'center', gap:16, color:'#64748b', fontSize:12}}>
                <span style={{display:'inline-flex', alignItems:'center', gap:6}}>
                  <span style={{width:8, height:8, borderRadius:999, background:'#ff6b35'}} /> Unidades de Inventario
                </span>
                <span style={{display:'inline-flex', alignItems:'center', gap:6}}>
                  <span style={{width:8, height:8, borderRadius:999, background:'#cbd5e1'}} /> Meta Proyectada
                </span>
              </div>
              <div style={{display:'inline-flex', alignItems:'center', gap:6, color:'#94a3b8', fontSize:12}}>
                <Clock size={14} /> Última actualización: Hoy, 10:45 AM
              </div>
            </div>
        </ChartCard>

          {exportOpen && (
            <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.45)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:50 }}>
              <div style={{ background:'#fff', width:420, borderRadius:12, padding:20, boxShadow:'0 20px 60px rgba(0,0,0,0.3)' }}>
                <h3 style={{ marginTop:0, marginBottom:8 }}>Exportar a Excel</h3>
                <p style={{ marginTop:0, color:'#4a5568' }}>¿Qué periodo deseas exportar al Excel?</p>
                <div style={{ display:'flex', flexDirection:'column', gap:8, margin:'12px 0' }}>
                  <label style={{display:'flex', alignItems:'center', gap:8}}>
                    <input type="radio" name="period" value="dia" checked={exportPeriod==='dia'} onChange={()=>setExportPeriod('dia')} /> Día (Hoy)
                  </label>
                  <label style={{display:'flex', alignItems:'center', gap:8}}>
                    <input type="radio" name="period" value="semana" checked={exportPeriod==='semana'} onChange={()=>setExportPeriod('semana')} /> Semana (últimos 7 días)
                  </label>
                  <label style={{display:'flex', alignItems:'center', gap:8}}>
                    <input type="radio" name="period" value="mes" checked={exportPeriod==='mes'} onChange={()=>setExportPeriod('mes')} /> Mes (días del mes actual)
                  </label>
                  <label style={{display:'flex', alignItems:'center', gap:8}}>
                    <input type="radio" name="period" value="anio" checked={exportPeriod==='anio'} onChange={()=>setExportPeriod('anio')} /> Año (últimos 12 meses)
                  </label>
                </div>
                <div style={{ display:'flex', justifyContent:'flex-end', gap:8 }}>
                  <button onClick={()=>setExportOpen(false)} style={{ padding:'8px 12px', border:'1px solid #e2e8f0', background:'#fff', borderRadius:8 }}>Cancelar</button>
                  <button onClick={()=>{
                    // Construir un XLSX detallado con dos hojas: Datos y Resumen
                    let header = ['Periodo','Inventario','Meta Proyectada'];
                    let datos = [];

                    if (exportPeriod==='dia'){
                      const val = Math.floor(Math.random()*900)+300;
                      datos = [['Hoy', val, Math.round(val*1.05)]];
                    } else if (exportPeriod==='semana'){
                      const week = trendData.slice(0,7);
                      datos = week.map(d => [d.day, d.value, Math.round(d.value*1.05)]);
                    } else if (exportPeriod==='mes'){
                      // generar días del mes actual
                      const now = new Date();
                      const year = now.getFullYear();
                      const month = now.getMonth();
                      const daysInMonth = new Date(year, month+1, 0).getDate();
                      datos = Array.from({length: daysInMonth}, (_,i)=>{
                        const label = (i+1).toString().padStart(2,'0');
                        const val = Math.floor(Math.random()*900)+300;
                        return [label, val, Math.round(val*1.05)];
                      });
                      header = ['Día','Inventario','Meta Proyectada'];
                    } else {
                      // anio: últimos 12 meses
                      datos = monthlyData.map(m => [m.month, m.value, Math.round(m.value*1.05)]);
                      header = ['Mes','Inventario','Meta Proyectada'];
                    }

                    const total = datos.reduce((acc, r)=>acc + (Number(r[1])||0), 0);
                    const promedio = datos.length ? Math.round(total / datos.length) : 0;
                    const maximo = datos.reduce((acc, r)=>Math.max(acc, Number(r[1])||0), 0);
                    const minimo = datos.reduce((acc, r)=>Math.min(acc, Number(r[1])||0), datos.length?Number(datos[0][1]):0);

                    const hojaDatos = XLSX.utils.aoa_to_sheet([header, ...datos]);
                    hojaDatos['!cols'] = [
                      { wch: 16 }, // Periodo
                      { wch: 14 }, // Inventario
                      { wch: 16 }  // Meta Proyectada
                    ];

                    const hojaResumen = XLSX.utils.aoa_to_sheet([
                      ['Resumen'],
                      ['Registros', datos.length],
                      ['Total Inventario', total],
                      ['Promedio', promedio],
                      ['Máximo', maximo],
                      ['Mínimo', minimo],
                      ['Generado', new Date().toLocaleString('es-ES')]
                    ]);
                    hojaResumen['!cols'] = [{ wch: 20 }, { wch: 18 }];

                    const wb = XLSX.utils.book_new();
                    XLSX.utils.book_append_sheet(wb, hojaDatos, 'Datos');
                    XLSX.utils.book_append_sheet(wb, hojaResumen, 'Resumen');
                    const nombre = `inventario_${exportPeriod}.xlsx`;
                    XLSX.writeFile(wb, nombre);
                    setExportOpen(false);
                  }} style={{ padding:'8px 12px', background:'#ff6b35', color:'#fff', border:'none', borderRadius:8, fontWeight:700 }}>Exportar</button>
                </div>
              </div>
            </div>
          )}

        <div style={{ background: 'white', padding: 24, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <h3 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 800 }}>Categorías Principales</h3>
          {topCategories.map((cat, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                <span style={{ color: '#4a5568', fontWeight: 700 }}>{cat.name}</span>
                <span style={{ color: '#1a202c', fontWeight: 800 }}>{cat.value.toLocaleString()}</span>
              </div>
              <div style={{ background: '#f7fafc', height: 8, borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ background: 'linear-gradient(90deg, #ff6b35, #ff8c42)', width: `${(cat.value / totalProducts) * 100}%`, height: '100%' }} />
              </div>
            </div>
          ))}
          <button style={{ width: '100%', padding: 10, border: '1px solid #e2e8f0', background: 'white', borderRadius: 8, fontSize: 14, fontWeight: 700, color: '#4a5568', cursor: 'pointer' }}>Ver todas las categorías</button>
        </div>
      </div>

      <div style={{ background: 'white', padding: 24, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <AlertTriangle size={20} color="#f56565" />
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>Alertas de vencimiento recientes</h3>
          </div>
          <button style={{ color: '#ff6b35', fontSize: 14, fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer' }}>
            Ver todas las alertas
          </button>
        </div>

        <table style={{ width: '100%', fontSize: 14 }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #f7fafc', textAlign: 'left' }}>
              <th style={{ padding: 12, color: '#718096', fontWeight: 700, fontSize: 12, textTransform: 'uppercase' }}>Producto</th>
              <th style={{ padding: 12, color: '#718096', fontWeight: 700, fontSize: 12, textTransform: 'uppercase' }}>SKU</th>
              <th style={{ padding: 12, color: '#718096', fontWeight: 700, fontSize: 12, textTransform: 'uppercase' }}>Local</th>
              <th style={{ padding: 12, color: '#718096', fontWeight: 700, fontSize: 12, textTransform: 'uppercase' }}>Vence</th>
              <th style={{ padding: 12, color: '#718096', fontWeight: 700, fontSize: 12, textTransform: 'uppercase' }}>Estado</th>
            </tr>
          </thead>
          <tbody>
            {recentAlerts.map(product => {
              const location = data.locations.find(l => l.id === product.locationId);
              const status = getExpiryStatus(product.expiryDate);
              const statusConfig = {
                expired: { bg: '#fee', color: '#c53030', text: 'VENCIDO' },
                critical: { bg: '#fff5f5', color: '#e53e3e', text: 'CRÍTICO' },
                warning: { bg: '#fffaf0', color: '#dd6b20', text: 'POR VENCER' }
              };
              const config = statusConfig[status];

              return (
                <tr key={product.id} style={{ borderBottom: '1px solid #f7fafc' }}>
                  <td style={{ padding: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ background: '#f7fafc', padding: 8, borderRadius: 6 }}>
                        <Package size={18} color="#4a5568" />
                      </div>
                      <span style={{ fontWeight: 700, color: '#1a202c' }}>{product.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: 16, color: '#718096' }}>{product.sku}</td>
                  <td style={{ padding: 16, color: '#4a5568' }}>{location?.name}</td>
                  <td style={{ padding: 16, color: '#4a5568' }}>{new Date(product.expiryDate).toLocaleDateString('es-ES', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                  <td style={{ padding: 16 }}>
                    <span style={{ background: config.bg, color: config.color, padding: '6px 12px', borderRadius: 999, fontSize: 12, fontWeight: 800 }}>
                      {config.text}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
