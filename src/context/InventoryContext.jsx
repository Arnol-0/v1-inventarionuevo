import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

// Utility Functions
export const generateId = () => Math.random().toString(36).substr(2, 9);

export const getDaysUntilExpiry = (expiryDate) => {
  if (!expiryDate) return null;
  const today = new Date();
  const expiry = new Date(expiryDate);
  const diffTime = expiry - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

export const getExpiryStatus = (expiryDate) => {
  if (!expiryDate) return 'none';
  const days = getDaysUntilExpiry(expiryDate);
  if (days < 0) return 'expired';
  if (days <= 7) return 'critical';
  if (days <= 30) return 'warning';
  return 'good';
};

const initialData = {
  users: [
    { id: '1', email: 'admin@inventory.com', password: 'admin123', role: 'admin', name: 'Admin Central', locationId: null, twoFactorEnabled: false, twoFactorMethod: 'email', emailNotifications: true, weeklyReports: true },
    { id: '2', email: 'store1@inventory.com', password: 'store123', role: 'user', name: 'Juan Pérez', locationId: 'loc1', twoFactorEnabled: false, twoFactorMethod: 'email', emailNotifications: true, weeklyReports: false },
    { id: '3', email: 'store2@inventory.com', password: 'store123', role: 'user', name: 'María García', locationId: 'loc2', twoFactorEnabled: false, twoFactorMethod: 'email', emailNotifications: true, weeklyReports: false },
  ],
  locations: [
    { id: 'loc1', name: 'Downtown Store - Seattle', code: 'LOC-98231', status: 'active', address: '4th Ave, Seattle, WA', email: 'ny-alerts@stockmaster.com', created: '2024-01-15' },
    { id: 'loc2', name: 'Westside Distribution', code: 'LOC-98232', status: 'active', address: 'Los Angeles, CA', email: 'la-mgr@stockmaster.com', created: '2024-02-20' },
    { id: 'loc3', name: 'Central Warehouse', code: 'LOC-98233', status: 'inactive', address: 'Chicago, IL', email: '', created: '2024-03-10' },
  ],
  products: [
    { id: 'p1', name: 'Wireless Headphones MX-5', sku: 'SKU-94022', category: 'Electrónica', expiryDate: '2024-10-24', quantity: 45, locationId: 'loc1' },
    { id: 'p2', name: 'Organic Matcha Tea 500g', sku: 'SKU-11203', category: 'Bebidas', expiryDate: '2023-09-30', quantity: 12, locationId: 'loc1' },
    { id: 'p3', name: 'Eco-Friendly Notebook', sku: 'NBK-001', category: 'Papelería', expiryDate: null, quantity: 450, locationId: 'loc1' },
    { id: 'p4', name: 'Organic Oat Milk', sku: 'BVR-442', category: 'Bebidas', expiryDate: '2024-10-12', quantity: 12, locationId: 'loc1' },
    { id: 'p5', name: 'Whole Grain Bread', sku: 'BAK-119', category: 'Panadería', expiryDate: '2024-05-20', quantity: 85, locationId: 'loc1' },
    { id: 'p6', name: 'Natural Spring Water', sku: 'BVR-001', category: 'Bebidas', expiryDate: '2026-01-15', quantity: 1120, locationId: 'loc1' },
    { id: 'p7', name: 'Artisanal Cheese Wheel', sku: 'DRY-998', category: 'Lácteos', expiryDate: '2024-07-10', quantity: 24, locationId: 'loc1' },
    { id: 'p8', name: 'Greek Yogurt 500g', sku: 'SKU-2938', category: 'Lácteos', expiryDate: '2023-11-01', quantity: 12, locationId: 'loc2' },
    { id: 'p9', name: 'Organic Milk 1L', sku: 'SKU-1022', category: 'Bebidas', expiryDate: '2023-11-05', quantity: 38, locationId: 'loc2' },
    { id: 'p10', name: 'Artisan Sourdough', sku: 'SKU-8821', category: 'Panadería', expiryDate: '2023-11-06', quantity: 21, locationId: 'loc2' },
    { id: 'p11', name: 'Blueberry Muffin', sku: 'SKU-0911', category: 'Panadería', expiryDate: '2023-11-10', quantity: 64, locationId: 'loc2' },
    { id: 'p12', name: 'Premium Coffee Beans', sku: 'CFE-550', category: 'Bebidas', expiryDate: '2025-03-15', quantity: 230, locationId: 'loc2' },
  ],
  categories: ['Electrónica', 'Bebidas', 'Papelería', 'Panadería', 'Lácteos', 'Decoración del hogar', 'Cocina', 'Jardinería', 'Productos frescos', 'Embutidos', 'Mariscos'],
  alerts: {
    globalInterval: 'standard', // 'standard' (7 días), 'extended' (15), 'critical' (30)
    locationAlerts: {
      loc1: { enabled: true, email: 'ny-alerts@stockmaster.com', frequency: 'weekly' },
      loc2: { enabled: true, email: 'la-mgr@stockmaster.com', frequency: 'daily' },
      loc3: { enabled: false, email: '', frequency: 'daily' },
    }
  }
};

const InventoryContext = createContext(null);
export const useInventory = () => useContext(InventoryContext);

export const InventoryProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('inventoryData');
    return saved ? JSON.parse(saved) : initialData;
  });
  const [currentUserId, setCurrentUserId] = useState(() => localStorage.getItem('sessionUserId'));
  // Theme (light | dark)
  const [theme, setTheme] = useState(() => localStorage.getItem('inventoryTheme') || 'light');

  useEffect(() => {
    localStorage.setItem('inventoryData', JSON.stringify(data));
  }, [data]);
  // Simple migration to español for categories/products if old English labels are detected
  useEffect(() => {
    const englishToSpanish = {
      'Electronics': 'Electrónica',
      'Beverage': 'Bebidas',
      'Stationery': 'Papelería',
      'Bakery': 'Panadería',
      'Dairy': 'Lácteos',
      'Home Decor': 'Decoración del hogar',
      'Kitchen': 'Cocina',
      'Gardening': 'Jardinería',
      'Fresh Produce': 'Productos frescos',
      'Deli Meats': 'Embutidos',
      'Seafood': 'Mariscos'
    };
    if (data.categories && data.categories.some(c => englishToSpanish[c])) {
      setData(prev => ({
        ...prev,
        categories: prev.categories.map(c => englishToSpanish[c] || c),
        products: prev.products.map(p => ({ ...p, category: englishToSpanish[p.category] || p.category }))
      }));
    }
  }, [data.categories]);
  useEffect(() => {
    if (currentUserId) localStorage.setItem('sessionUserId', currentUserId); else localStorage.removeItem('sessionUserId');
  }, [currentUserId]);
  useEffect(() => {
    localStorage.setItem('inventoryTheme', theme);
  }, [theme]);

  const login = (userId) => setCurrentUserId(userId);
  const logout = () => setCurrentUserId(null);
  const currentUser = useMemo(() => data.users.find(u => u.id === currentUserId) || null, [data.users, currentUserId]);
  const updateUser = (userId, patch) => {
    setData(prev => ({
      ...prev,
      users: prev.users.map(u => u.id === userId ? { ...u, ...patch } : u)
    }));
  };

  const updateAlertsGlobal = (interval) => {
    setData(prev => ({
      ...prev,
      alerts: { ...prev.alerts, globalInterval: interval }
    }));
  };
  const updateLocationAlert = (locationId, patch) => {
    setData(prev => ({
      ...prev,
      alerts: {
        ...prev.alerts,
        locationAlerts: {
          ...prev.alerts.locationAlerts,
          [locationId]: { ...prev.alerts.locationAlerts[locationId], ...patch }
        }
      }
    }));
  };

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  const value = useMemo(() => ({
    data,
    setData,
    currentUser,
    currentUserId,
    login,
    logout,
    updateUser,
    updateAlertsGlobal,
    updateLocationAlert,
    theme,
    setTheme,
    toggleTheme
  }), [data, currentUser, currentUserId, theme]);
  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>;
};
