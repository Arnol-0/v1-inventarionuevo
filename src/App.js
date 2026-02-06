export default function App(){
  // Este componente no se usa; la aplicación rinde AppRouter.
  return null;
}
/* Legacy monolithic app code (commented out)
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Calendar, Package, MapPin, Users, Settings, TrendingUp, AlertTriangle, X, Check, Mail, Download, Plus, Edit2, Trash2, Eye, EyeOff, Search, Filter, Bell, LogOut, ChevronDown, FileText, BarChart3 } from 'lucide-react';

// Utility Functions
const generateId = () => Math.random().toString(36).substr(2, 9);

const initialData = {
  users: [
    { id: '1', email: 'admin@inventory.com', password: 'admin123', role: 'admin', name: 'Admin Central', locationId: null },
    { id: '2', email: 'store1@inventory.com', password: 'store123', role: 'user', name: 'Juan Pérez', locationId: 'loc1' },
    { id: '3', email: 'store2@inventory.com', password: 'store123', role: 'user', name: 'María García', locationId: 'loc2' },
  ],
  locations: [
    { id: 'loc1', name: 'Downtown Store - Seattle', code: 'LOC-98231', status: 'active', address: '4th Ave, Seattle, WA', email: 'ny-alerts@stockmaster.com', created: '2024-01-15' },
    { id: 'loc2', name: 'Westside Distribution', code: 'LOC-98232', status: 'active', address: 'Los Angeles, CA', email: 'la-mgr@stockmaster.com', created: '2024-02-20' },
    { id: 'loc3', name: 'Central Warehouse', code: 'LOC-98233', status: 'inactive', address: 'Chicago, IL', email: '', created: '2024-03-10' },
  ],
  products: [
    { id: 'p1', name: 'Wireless Headphones MX-5', sku: 'SKU-94022', category: 'Electronics', expiryDate: '2024-10-24', quantity: 45, locationId: 'loc1' },
    { id: 'p2', name: 'Organic Matcha Tea 500g', sku: 'SKU-11203', category: 'Beverage', expiryDate: '2023-09-30', quantity: 12, locationId: 'loc1' },
    { id: 'p3', name: 'Eco-Friendly Notebook', sku: 'NBK-001', category: 'Stationery', expiryDate: null, quantity: 450, locationId: 'loc1' },
    { id: 'p4', name: 'Organic Oat Milk', sku: 'BVR-442', category: 'Beverage', expiryDate: '2024-10-12', quantity: 12, locationId: 'loc1' },
    { id: 'p5', name: 'Whole Grain Bread', sku: 'BAK-119', category: 'Bakery', expiryDate: '2024-05-20', quantity: 85, locationId: 'loc1' },
    { id: 'p6', name: 'Natural Spring Water', sku: 'BVR-001', category: 'Beverage', expiryDate: '2026-01-15', quantity: 1120, locationId: 'loc1' },
    { id: 'p7', name: 'Artisanal Cheese Wheel', sku: 'DRY-998', category: 'Dairy', expiryDate: '2024-07-10', quantity: 24, locationId: 'loc1' },
    { id: 'p8', name: 'Greek Yogurt 500g', sku: 'SKU-2938', category: 'Dairy', expiryDate: '2023-11-01', quantity: 12, locationId: 'loc2' },
    { id: 'p9', name: 'Organic Milk 1L', sku: 'SKU-1022', category: 'Beverage', expiryDate: '2023-11-05', quantity: 38, locationId: 'loc2' },
    { id: 'p10', name: 'Artisan Sourdough', sku: 'SKU-8821', category: 'Bakery', expiryDate: '2023-11-06', quantity: 21, locationId: 'loc2' },
    { id: 'p11', name: 'Blueberry Muffin', sku: 'SKU-0911', category: 'Bakery', expiryDate: '2023-11-10', quantity: 64, locationId: 'loc2' },
    { id: 'p12', name: 'Premium Coffee Beans', sku: 'CFE-550', category: 'Beverage', expiryDate: '2025-03-15', quantity: 230, locationId: 'loc2' },
  ],
  categories: ['Electronics', 'Beverage', 'Stationery', 'Bakery', 'Dairy', 'Home Decor', 'Kitchen', 'Gardening', 'Fresh Produce', 'Deli Meats', 'Seafood'],
};

// Helper functions
const getDaysUntilExpiry = (expiryDate) => {
  if (!expiryDate) return null;
  const today = new Date();
  const expiry = new Date(expiryDate);
  const diffTime = expiry - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

const getExpiryStatus = (expiryDate) => {
  if (!expiryDate) return 'none';
  const days = getDaysUntilExpiry(expiryDate);
  if (days < 0) return 'expired';
  if (days <= 7) return 'critical';
  if (days <= 30) return 'warning';
  return 'good';
};

const App = () => {
  // State Management
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('login');
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('inventoryData');
    return saved ? JSON.parse(saved) : initialData;
  });

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('inventoryData', JSON.stringify(data));
  }, [data]);

  // Login Component
  const LoginView = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = (e) => {
      e.preventDefault();
      const user = data.users.find(u => u.email === email && u.password === password);
      if (user) {
        setCurrentUser(user);
        setCurrentView(user.role === 'admin' ? 'admin-dashboard' : 'store-operations');
      } else {
        setError('Credenciales inválidas');
      }
    };

    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        <div style={{ background: 'white', borderRadius: '16px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)', maxWidth: '440px', width: '100%', overflow: 'hidden' }}>
          <div style={{ background: 'linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%)', padding: '48px 32px', textAlign: 'center' }}>
            <div style={{ background: 'rgba(255,255,255,0.2)', width: '80px', height: '80px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <Package size={40} color="white" />
            </div>
            <h1 style={{ color: 'white', fontSize: '28px', fontWeight: '700', margin: '0 0 8px' }}>Bienvenido de Nuevo</h1>
            <p style={{ color: 'rgba(255,255,255,0.9)', margin: 0, fontSize: '15px' }}>Ingresa a tu panel de inventario</p>
          </div>

          <form onSubmit={handleLogin} style={{ padding: '40px 32px' }}>
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', color: '#2d3748' }}>
                Correo Electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@empresa.com"
                style={{ width: '100%', padding: '12px 16px', border: '2px solid #e2e8f0', borderRadius: '8px', fontSize: '15px', transition: 'all 0.2s', outline: 'none' }}
                onFocus={(e) => e.target.style.borderColor = '#ff6b35'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', color: '#2d3748' }}>
                Contraseña
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ingresa tu contraseña"
                  style={{ width: '100%', padding: '12px 16px', paddingRight: '48px', border: '2px solid #e2e8f0', borderRadius: '8px', fontSize: '15px', transition: 'all 0.2s', outline: 'none' }}
                  onFocus={(e) => e.target.style.borderColor = '#ff6b35'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#718096' }}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#4a5568', cursor: 'pointer' }}>
                <input type="checkbox" style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
                Recordarme
              </label>
              <a href="#" style={{ color: '#ff6b35', fontSize: '14px', textDecoration: 'none', fontWeight: '600' }}>¿Olvidaste tu contraseña?</a>
            </div>

            {error && (
              <div style={{ background: '#fee', border: '1px solid #fcc', color: '#c33', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px' }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              style={{ width: '100%', padding: '14px', background: 'linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%)', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 12px rgba(255,107,53,0.3)' }}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Iniciar Sesión
            </button>

            <div style={{ marginTop: '24px', padding: '20px', background: '#f7fafc', borderRadius: '8px', fontSize: '13px', color: '#4a5568' }}>
              <strong style={{ display: 'block', marginBottom: '8px', color: '#2d3748' }}>Credenciales de prueba:</strong>
              <div style={{ marginBottom: '4px' }}><strong>Admin:</strong> admin@inventory.com / admin123</div>
              <div><strong>Usuario:</strong> store1@inventory.com / store123</div>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Locations Management
  const LocationsManagement = () => {
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingLocation, setEditingLocation] = useState(null);

    const handleAddLocation = (formData) => {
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
      if (window.confirm('¿Estás seguro de eliminar este local?')) {
        setData({
          ...data,
          locations: data.locations.filter(l => l.id !== id),
          products: data.products.filter(p => p.locationId !== id),
          users: data.users.map(u => u.locationId === id ? { ...u, locationId: null } : u)
        });
      }
    };

    return (
      <div style={{ minHeight: '100vh', background: '#f7fafc' }}>
        <nav style={{ background: 'white', borderBottom: '1px solid #e2e8f0', padding: '16px 32px' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              onClick={() => setCurrentView('admin-dashboard')}
              style={{ background: '#f7fafc', border: 'none', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '600', color: '#4a5568' }}
            >
              ← Volver al Dashboard
            </button>
          </div>
        </nav>

        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
            <div>
              <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#1a202c', margin: '0 0 8px' }}>Gestión de Locales</h1>
              <p style={{ color: '#718096', margin: 0 }}>Administra todos los locales de la red</p>
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              style={{ padding: '12px 24px', background: 'linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%)', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <Plus size={18} />
              Nuevo Local
            </button>
          </div>

          {showAddForm && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
              <div style={{ background: 'white', borderRadius: '12px', maxWidth: '600px', width: '100%', padding: '32px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Agregar Nuevo Local</h2>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const formData = {
                    name: e.target.name.value,
                    address: e.target.address.value,
                    email: e.target.email.value
                  };
                  handleAddLocation(formData);
                }}>
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Nombre del Local</label>
                    <input name="name" required style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px' }} />
                  </div>
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Dirección</label>
                    <input name="address" required style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px' }} />
                  </div>
                  <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Email para Reportes</label>
                    <input name="email" type="email" required style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px' }} />
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button type="button" onClick={() => setShowAddForm(false)} style={{ flex: 1, padding: '12px', border: '1px solid #e2e8f0', background: 'white', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                      Cancelar
                    </button>
                    <button type="submit" style={{ flex: 1, padding: '12px', background: '#ff6b35', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                      Crear Local
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
            <table style={{ width: '100%', fontSize: '14px' }}>
              <thead>
                <tr style={{ background: '#f7fafc', borderBottom: '2px solid #e2e8f0' }}>
                  <th style={{ padding: '16px', textAlign: 'left', color: '#718096', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase' }}>Nombre</th>
                  <th style={{ padding: '16px', textAlign: 'left', color: '#718096', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase' }}>Código</th>
                  <th style={{ padding: '16px', textAlign: 'left', color: '#718096', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase' }}>Dirección</th>
                  <th style={{ padding: '16px', textAlign: 'left', color: '#718096', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase' }}>Estado</th>
                  <th style={{ padding: '16px', textAlign: 'left', color: '#718096', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase' }}>Email</th>
                  <th style={{ padding: '16px', textAlign: 'left', color: '#718096', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {data.locations.map(location => (
                  <tr key={location.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <td style={{ padding: '16px', fontWeight: '600', color: '#1a202c' }}>{location.name}</td>
                    <td style={{ padding: '16px', color: '#718096' }}>{location.code}</td>
                    <td style={{ padding: '16px', color: '#4a5568' }}>{location.address}</td>
                    <td style={{ padding: '16px' }}>
                      <span style={{
                        background: location.status === 'active' ? '#c6f6d5' : '#fed7d7',
                        color: location.status === 'active' ? '#22543d' : '#742a2a',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '11px',
                        fontWeight: '700',
                        textTransform: 'uppercase'
                      }}>
                        {location.status === 'active' ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td style={{ padding: '16px', color: '#4a5568' }}>{location.email || '-'}</td>
                    <td style={{ padding: '16px' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button style={{ padding: '6px 12px', background: '#f7fafc', border: 'none', borderRadius: '6px', cursor: 'pointer', color: '#4a5568' }}>
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteLocation(location.id)}
                          style={{ padding: '6px 12px', background: '#fee', border: 'none', borderRadius: '6px', cursor: 'pointer', color: '#e53e3e' }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // Admin Dashboard
  const AdminDashboard = () => {
    const [selectedLocation, setSelectedLocation] = useState(null);

    const allProducts = data.products;
    const totalProducts = allProducts.length;
    const expiringSoon = allProducts.filter(p => {
      const status = getExpiryStatus(p.expiryDate);
      return status === 'warning' || status === 'critical';
    }).length;
    const expired = allProducts.filter(p => getExpiryStatus(p.expiryDate) === 'expired').length;

    // Get products by category
    const categoryData = {};
    data.categories.forEach(cat => {
      const count = allProducts.filter(p => p.category === cat).length;
      if (count > 0) categoryData[cat] = count;
    });
    const topCategories = Object.entries(categoryData)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name, value]) => ({ name, value }));

    // Inventory trends (mock data for 7 days)
    const trendData = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => ({
      day,
      value: Math.floor(Math.random() * 500) + 300
    }));

    // Recent expiry alerts
    const recentAlerts = allProducts
      .filter(p => ['warning', 'critical', 'expired'].includes(getExpiryStatus(p.expiryDate)))
      .sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate))
      .slice(0, 5);

    const StatCard = ({ title, value, change, icon: Icon, trend }) => (
      <div style={{ background: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
          <div>
            <div style={{ color: '#718096', fontSize: '13px', fontWeight: '600', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{title}</div>
            <div style={{ fontSize: '32px', fontWeight: '700', color: '#1a202c' }}>{value.toLocaleString()}</div>
          </div>
          <div style={{ background: trend === 'up' ? '#fee' : trend === 'down' ? '#eff6ff' : '#f7fafc', padding: '12px', borderRadius: '10px' }}>
            <Icon size={24} color={trend === 'up' ? '#f56565' : trend === 'down' ? '#4299e1' : '#ff6b35'} />
          </div>
        </div>
        {change && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: change.includes('+') ? '#48bb78' : '#f56565', fontWeight: '600' }}>
            <TrendingUp size={14} style={{ transform: change.includes('-') ? 'rotate(180deg)' : 'none' }} />
            {change}
          </div>
        )}
      </div>
    );

    if (selectedLocation) {
      return <LocationDetail locationId={selectedLocation} onBack={() => setSelectedLocation(null)} />;
    }

    return (
      <div style={{ minHeight: '100vh', background: '#f7fafc' }}>
        <nav style={{ background: 'white', borderBottom: '1px solid #e2e8f0', padding: '0 32px' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ background: 'linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%)', padding: '10px', borderRadius: '10px' }}>
                <Package size={24} color="white" />
              </div>
              <div>
                <h1 style={{ margin: 0, fontSize: '20px', fontWeight: '700', color: '#1a202c' }}>Admin Central</h1>
                <p style={{ margin: 0, fontSize: '13px', color: '#718096' }}>Panel de Gestión</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ position: 'relative' }}>
                <Search size={18} color="#cbd5e0" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  placeholder="Buscar inventario, locales, órdenes..."
                  style={{ paddingLeft: '40px', paddingRight: '16px', padding: '10px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px', width: '300px', outline: 'none' }}
                  onFocus={(e) => e.target.style.borderColor = '#ff6b35'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>
              <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', position: 'relative' }}>
                <Bell size={22} color="#4a5568" />
                <span style={{ position: 'absolute', top: '-4px', right: '-4px', background: '#f56565', color: 'white', borderRadius: '50%', width: '18px', height: '18px', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>
                  {recentAlerts.length}
                </span>
              </button>
              <button
                onClick={() => setCurrentView('locations')}
                style={{ padding: '10px 20px', background: 'linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%)', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <Plus size={18} />
                Nuevo Local
              </button>
            </div>
          </div>
        </nav>

        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px' }}>
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#1a202c', margin: '0 0 8px' }}>Vista General del Dashboard</h2>
            <p style={{ color: '#718096', margin: 0 }}>Seguimiento en tiempo real del inventario y vencimientos en {data.locations.filter(l => l.status === 'active').length} locales activos.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '32px' }}>
            <StatCard title="Total de Productos" value={totalProducts} change="+5% desde el mes pasado" icon={Package} />
            <StatCard title="Por Vencer Pronto" value={expiringSoon} change={`+${expiringSoon} desde ayer`} icon={AlertTriangle} trend="up" />
            <StatCard title="Vencidos" value={expired} change="-10% desde el mes pasado" icon={X} trend="down" />
            <StatCard title="Locales Totales" value={data.locations.length} icon={MapPin} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '32px' }}>
            <div style={{ background: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1a202c', margin: 0 }}>Tendencias de Inventario</h3>
                <select style={{ padding: '8px 32px 8px 12px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '14px', color: '#4a5568', cursor: 'pointer', background: 'white', outline: 'none' }}>
                  <option>Últimos 30 Días</option>
                  <option>Últimos 7 Días</option>
                  <option>Este Mes</option>
                </select>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="day" stroke="#718096" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#718096" style={{ fontSize: '12px' }} />
                  <Tooltip contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px' }} />
                  <Bar dataKey="value" fill="#ff6b35" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={{ background: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1a202c', margin: '0 0 20px' }}>Categorías Principales</h3>
              {topCategories.map((cat, i) => (
                <div key={i} style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '14px' }}>
                    <span style={{ color: '#4a5568', fontWeight: '600' }}>{cat.name}</span>
                    <span style={{ color: '#1a202c', fontWeight: '700' }}>{cat.value.toLocaleString()}</span>
                  </div>
                  <div style={{ background: '#f7fafc', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ background: 'linear-gradient(90deg, #ff6b35, #ff8c42)', width: `${(cat.value / totalProducts) * 100}%`, height: '100%', borderRadius: '4px' }} />
                  </div>
                </div>
              ))}
              <button style={{ width: '100%', padding: '10px', border: '1px solid #e2e8f0', background: 'white', borderRadius: '8px', fontSize: '14px', fontWeight: '600', color: '#4a5568', cursor: 'pointer', marginTop: '12px' }}>
                Ver Todas las Categorías
              </button>
            </div>
          </div>

          <div style={{ background: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', marginBottom: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <AlertTriangle size={24} color="#f56565" />
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1a202c', margin: 0 }}>Alertas de Vencimiento Recientes</h3>
              </div>
              <button style={{ color: '#ff6b35', fontSize: '14px', fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer' }}>
                Ver Todas las Alertas
              </button>
            </div>

            <table style={{ width: '100%', fontSize: '14px' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #f7fafc', textAlign: 'left' }}>
                  <th style={{ padding: '12px', color: '#718096', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Nombre del Producto</th>
                  <th style={{ padding: '12px', color: '#718096', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>SKU</th>
                  <th style={{ padding: '12px', color: '#718096', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Local</th>
                  <th style={{ padding: '12px', color: '#718096', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Fecha de Vencimiento</th>
                  <th style={{ padding: '12px', color: '#718096', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Estado</th>
                </tr>
              </thead>
              <tbody>
                {recentAlerts.map(product => {
                  const location = data.locations.find(l => l.id === product.locationId);
                  const status = getExpiryStatus(product.expiryDate);
                  const statusConfig = {
                    expired: { bg: '#fee', color: '#c53030', text: 'VENCIDO' },
                    critical: { bg: '#fff5f5', color: '#e53e3e', text: 'VENCE PRONTO' },
                    warning: { bg: '#fffaf0', color: '#dd6b20', text: 'ALERTA' }
                  };
                  const config = statusConfig[status];

                  return (
                    <tr key={product.id} style={{ borderBottom: '1px solid #f7fafc' }}>
                      <td style={{ padding: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ background: '#f7fafc', padding: '8px', borderRadius: '6px' }}>
                            <Package size={20} color="#4a5568" />
                          </div>
                          <span style={{ fontWeight: '600', color: '#1a202c' }}>{product.name}</span>
                        </div>
                      </td>
                      <td style={{ padding: '16px', color: '#718096' }}>{product.sku}</td>
                      <td style={{ padding: '16px', color: '#4a5568' }}>{location?.name}</td>
                      <td style={{ padding: '16px', color: '#4a5568' }}>{new Date(product.expiryDate).toLocaleDateString('es-ES', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                      <td style={{ padding: '16px' }}>
                        <span style={{ background: config.bg, color: config.color, padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: '700' }}>
                          {config.text}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div style={{ background: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1a202c', margin: '0 0 20px' }}>Todos los Locales</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
              {data.locations.map(location => {
                const locationProducts = data.products.filter(p => p.locationId === location.id);
                const locationExpiring = locationProducts.filter(p => {
                  const status = getExpiryStatus(p.expiryDate);
                  return status === 'warning' || status === 'critical';
                }).length;
                const locationExpired = locationProducts.filter(p => getExpiryStatus(p.expiryDate) === 'expired').length;

                return (
                  <div
                    key={location.id}
                    onClick={() => setSelectedLocation(location.id)}
                    style={{ border: '1px solid #e2e8f0', borderRadius: '10px', padding: '20px', cursor: 'pointer', transition: 'all 0.2s' }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#ff6b35'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(255,107,53,0.15)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.boxShadow = 'none'; }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ background: '#fff5f0', padding: '10px', borderRadius: '8px' }}>
                          <MapPin size={18} color="#ff6b35" />
                        </div>
                        <div>
                          <div style={{ fontWeight: '700', color: '#1a202c' }}>{location.name}</div>
                          <div style={{ fontSize: '12px', color: '#718096' }}>{location.code}</div>
                        </div>
                      </div>
                      <button style={{ padding: '8px 12px', background: '#f7fafc', border: 'none', borderRadius: '6px', cursor: 'pointer', color: '#4a5568', fontWeight: '600' }}>
                        Ver Detalles →
                      </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      <div style={{ background: '#f7fafc', padding: '12px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '12px', color: '#718096' }}>Productos</div>
                        <div style={{ fontWeight: '700', color: '#1a202c' }}>{locationProducts.length.toLocaleString()}</div>
                      </div>
                      <div style={{ background: '#fff5f7', padding: '12px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '12px', color: '#718096' }}>Alertas</div>
                        <div style={{ fontWeight: '700', color: '#1a202c' }}>{(locationExpiring + locationExpired).toLocaleString()}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Store Operations
  const StoreOperations = () => {
    const storeId = currentUser?.locationId || 'loc2';
    const store = data.locations.find(l => l.id === storeId);
    const storeProducts = data.products.filter(p => p.locationId === storeId);

    const expiringSoon = storeProducts.filter(p => {
      const status = getExpiryStatus(p.expiryDate);
      return status === 'warning' || status === 'critical';
    }).length;
    const expired = storeProducts.filter(p => getExpiryStatus(p.expiryDate) === 'expired').length;

    return (
      <div style={{ minHeight: '100vh', background: '#f7fafc' }}>
        <nav style={{ background: 'white', borderBottom: '1px solid #e2e8f0', padding: '0 32px' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ background: 'linear-gradient(135deg, #4299e1 0%, #63b3ed 100%)', padding: '10px', borderRadius: '10px' }}>
                <Users size={24} color="white" />
              </div>
              <div>
                <h1 style={{ margin: 0, fontSize: '20px', fontWeight: '700', color: '#1a202c' }}>Operaciones de Tienda</h1>
                <p style={{ margin: 0, fontSize: '13px', color: '#718096' }}>{store?.name}</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button
                onClick={() => setCurrentView('admin-dashboard')}
                style={{ padding: '10px 20px', background: '#f7fafc', color: '#4a5568', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
              >
                ← Volver al Dashboard
              </button>
            </div>
          </div>
        </nav>

        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '32px' }}>
            <div style={{ background: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <div style={{ background: '#ebf8ff', padding: '8px', borderRadius: '8px' }}>
                  <BarChart3 size={20} color="#4299e1" />
                </div>
                <span style={{ fontSize: '13px', color: '#718096', fontWeight: '600', textTransform: 'uppercase' }}>Stock Actual</span>
              </div>
              <div style={{ fontSize: '32px', fontWeight: '700', color: '#1a202c' }}>{storeProducts.reduce((acc, p) => acc + p.quantity, 0).toLocaleString()}</div>
              <div style={{ fontSize: '13px', color: '#4299e1', fontWeight: '600', marginTop: '8px' }}>+12 desde ayer</div>
            </div>

            <div style={{ background: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <div style={{ background: '#fffaf0', padding: '8px', borderRadius: '8px' }}>
                  <AlertTriangle size={20} color="#dd6b20" />
                </div>
                <span style={{ fontSize: '13px', color: '#718096', fontWeight: '600', textTransform: 'uppercase' }}>Por Vencer</span>
              </div>
              <div style={{ fontSize: '32px', fontWeight: '700', color: '#1a202c' }}>{expiringSoon}</div>
              <div style={{ fontSize: '13px', color: '#dd6b20', fontWeight: '600', marginTop: '8px' }}>
                {expiringSoon > 0 ? `Se requiere acción en ${expiringSoon} items` : 'No hay items por vencer'}
              </div>
            </div>

            <div style={{ background: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <div style={{ background: '#fff5f7', padding: '8px', borderRadius: '8px' }}>
                  <X size={20} color="#e53e3e" />
                </div>
                <span style={{ fontSize: '13px', color: '#718096', fontWeight: '600', textTransform: 'uppercase' }}>Items Vencidos</span>
              </div>
              <div style={{ fontSize: '32px', fontWeight: '700', color: '#1a202c' }}>{expired}</div>
              <div style={{ fontSize: '13px', color: '#e53e3e', fontWeight: '600', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <TrendingUp size={14} style={{ transform: 'rotate(180deg)' }} /> -2 vs. semana pasada
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '32px' }}>
            <div style={{ background: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1a202c', margin: 0 }}>Alertas Críticas y Por Vencer</h3>
                import React from 'react';
                import { BrowserRouter, Routes, Route } from 'react-router-dom';
                import { InventoryProvider } from './context/InventoryContext';
                import AppLayout from './layout/AppLayout';
                import Dashboard from './pages/Dashboard';
                import Locations from './pages/Locations';
                import Products from './pages/Products';
                import Reports from './pages/Reports';
                import Settings from './pages/Settings';
                import Login from './pages/Login';

                export default function App(){
                  return (
                    <InventoryProvider>
                      <BrowserRouter>
                        <Routes>
                          <Route path="/login" element={<Login />} />
                          <Route path="/" element={<AppLayout />}>
                            <Route index element={<Dashboard />} />
                            <Route path="locations" element={<Locations />} />
                            <Route path="products" element={<Products />} />
                            <Route path="reports" element={<Reports />} />
                            <Route path="settings" element={<Settings />} />
                          </Route>
                        </Routes>
                      </BrowserRouter>
                    </InventoryProvider>
                  );
                }
                            <span style={{ fontWeight: '600', color: '#1a202c' }}>{product.name}</span>
*/
