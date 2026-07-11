import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Home from '@/pages/Home';
import Login from '@/pages/admin/Login';
import AdminLayout from '@/pages/admin/AdminLayout';
import Messages from '@/pages/admin/Messages';
import Media from '@/pages/admin/Media';
import HeroEditor from '@/pages/admin/HeroEditor';
import SettingsPage from '@/pages/admin/SettingsPage';
import ProtectedRoute from '@/pages/admin/ProtectedRoute';

const ADMIN_HOSTNAME_PREFIX = 'admin.';

function AdminSubdomainRedirect() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onAdminSubdomain = window.location.hostname.startsWith(ADMIN_HOSTNAME_PREFIX);
    if (onAdminSubdomain && location.pathname === '/') {
      navigate('/admin', { replace: true });
    }
  }, [location.pathname, navigate]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AdminSubdomainRedirect />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Messages />} />
          <Route path="media" element={<Media />} />
          <Route path="hero" element={<HeroEditor />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
