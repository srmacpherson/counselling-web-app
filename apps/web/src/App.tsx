import { Route, Routes } from 'react-router-dom';
import { ProtectedAdminRoute } from './components/ProtectedAdminRoute';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { ClientDetailPage } from './pages/ClientDetailPage';
import { MarketingPage } from './pages/MarketingPage';

// Defines the application's public and authenticated route structure.
function App() {
  return (
    <Routes>
      <Route path="/" element={<MarketingPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin" element={<ProtectedAdminRoute><AdminDashboardPage /></ProtectedAdminRoute>} />
      <Route path="/admin/clients/:clientId" element={<ProtectedAdminRoute><ClientDetailPage /></ProtectedAdminRoute>} />
    </Routes>
  );
}

export default App;
