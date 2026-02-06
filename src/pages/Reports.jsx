import React, { useMemo, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useInventory, getExpiryStatus } from '../context/InventoryContext';

function LocationSummary({ locationId, onChange }){
	const { data } = useInventory();
	const accent = '#ff6b35';

	const summary = useMemo(() => {
		const prods = data.products.filter(p => p.locationId === locationId);
		const total = prods.length || 0;
		const expired = prods.filter(p => getExpiryStatus(p.expiryDate) === 'expired').length;
		const risky = prods.filter(p => ['warning','critical'].includes(getExpiryStatus(p.expiryDate))).length;
		const healthy = Math.max(total - expired - Math.floor(risky*0.3), 0);
		const percent = total ? Math.round((healthy / total) * 100) : 0;
		const delta = (Math.random()*6 - 1).toFixed(1); // -1.0% .. +5.0%

		const catCounts = {};
		data.categories.forEach(cat => { catCounts[cat] = 0; });
		prods.forEach(p => {
			const st = getExpiryStatus(p.expiryDate);
			if (['warning','critical','expired'].includes(st)) {
				catCounts[p.category] = (catCounts[p.category]||0) + 1;
			}
		});
		const topExpiring = Object.entries(catCounts)
			.sort((a,b)=>b[1]-a[1])
			.slice(0,5)
			.map(([name,count]) => ({ name, count }));

		return { total, expired, percent, delta, topExpiring };
	}, [locationId, data]);

	const gaugeOptions = {
		chart: { type: 'radialBar', toolbar: { show: false } },
		plotOptions: {
			radialBar: {
				startAngle: -90,
				endAngle: 90,
				hollow: { size: '60%' },
				track: { background: '#eee' },
				dataLabels: {
					name: { show: false },
					value: { fontSize: '24px', fontWeight: 800, color: '#111827' }
				}
			}
		},
		colors: [accent]
	};

	const maxCount = Math.max(...summary.topExpiring.map(t=>t.count), 1);

	return (
		<div style={{ background:'#fff', border:'1px solid #e2e8f0', borderRadius:12, boxShadow:'0 2px 8px rgba(0,0,0,0.06)', padding:16 }}>
			<div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:8 }}>
				<div style={{ fontSize:12, fontWeight:700, color:'#6b7280' }}>Seleccionar local</div>
				<div style={{ display:'flex', alignItems:'center', gap:8 }}>
					<select value={locationId} onChange={(e)=>onChange(e.target.value)} style={{ padding:'8px 10px', border:'1px solid #e2e8f0', borderRadius:8 }}>
						{data.locations.map(l => (
							<option key={l.id} value={l.id}>{l.name} ({l.status==='active'?'Activo':'Inactivo'})</option>
						))}
					</select>
				</div>
			</div>

			<div style={{ background:'#f9fafb', border:'1px solid #eef2f7', borderRadius:10, padding:12, marginBottom:12 }}>
				<div style={{ fontSize:12, fontWeight:700, color:'#6b7280', marginBottom:6 }}>Salud de Inventario</div>
				<div style={{ display:'flex', alignItems:'center', justifyContent:'center' }}>
					<ReactApexChart options={gaugeOptions} series={[summary.percent]} type="radialBar" height={160} />
				</div>
				<div style={{ textAlign:'center', color: Number(summary.delta) >= 0 ? '#16a34a' : '#dc2626', fontSize:12, fontWeight:700 }}>
					{Number(summary.delta) >= 0 ? '+' : ''}{summary.delta}% desde el mes pasado
				</div>
			</div>

			<div style={{ fontSize:13, fontWeight:800, color:'#111827', marginBottom:8 }}>Top 5 categorías por vencer</div>
			{summary.topExpiring.map((row, idx) => (
				<div key={idx} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', margin:'6px 0' }}>
					<div style={{ flex:1 }}>
						<div style={{ fontSize:13, color:'#374151' }}>{row.name}</div>
						<div style={{ background:'#f3f4f6', height:6, borderRadius:999 }}>
							<div style={{ width: `${(row.count / maxCount)*100}%`, height:6, background: accent, borderRadius:999 }} />
						</div>
					</div>
					<div style={{ color:'#ef4444', fontSize:12, fontWeight:700, marginLeft:10 }}>{row.count} ítems</div>
				</div>
			))}

			<div style={{ display:'flex', justifyContent:'space-between', marginTop:12 }}>
				<div>
					<div style={{ color:'#6b7280', fontSize:11, textTransform:'uppercase', fontWeight:700 }}>Productos totales</div>
					<div style={{ fontSize:22, fontWeight:800, color:'#111827' }}>{summary.total.toLocaleString('es-ES')}</div>
				</div>
				<div>
					<div style={{ color:'#ef4444', fontSize:11, textTransform:'uppercase', fontWeight:700 }}>Ítems vencidos</div>
					<div style={{ fontSize:22, fontWeight:800, color:'#ef4444' }}>{summary.expired.toLocaleString('es-ES')}</div>
				</div>
			</div>
		</div>
	);
}

export default function Reports(){
	const { data } = useInventory();
	const [primaryId, setPrimaryId] = useState(data.locations[0]?.id || '');
	const [compareId, setCompareId] = useState(data.locations[1]?.id || data.locations[0]?.id || '');

	return (
		<div>
			<h2 style={{ marginTop: 0, fontSize: 24, fontWeight: 800 }}>Reportes y Analíticas</h2>
			<div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
				<LocationSummary locationId={primaryId} onChange={setPrimaryId} />
				<LocationSummary locationId={compareId} onChange={setCompareId} />
			</div>
		</div>
	);
}
