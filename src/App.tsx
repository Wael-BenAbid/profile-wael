import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import FaviconSync from '@/components/FaviconSync';
import Home from '@/pages/Home';
import Login from '@/pages/admin/Login';
import AdminLayout from '@/pages/admin/AdminLayout';
import Messages from '@/pages/admin/Messages';
import Media from '@/pages/admin/Media';
import HeroEditor from '@/pages/admin/HeroEditor';
import Tracking from '@/pages/admin/Tracking';
import SettingsPage from '@/pages/admin/SettingsPage';
import ProtectedRoute from '@/pages/admin/ProtectedRoute';

const ADMIN_HOSTNAME_PREFIX = 'admin.';
const isAdminSubdomain = window.location.hostname.startsWith(ADMIN_HOSTNAME_PREFIX);

// On admin.wael-ben-abid.me the root path is a dedicated entry point into
// the admin panel instead of the public showcase — no flash of the public
// homepage, and the showcase site itself never links to /admin.
function RootRoute() {
  return isAdminSubdomain ? <Navigate to="/admin" replace /> : <Home />;
}

export default function App() {
  return (
    <BrowserRouter>
      <FaviconSync />
      <Routes>
        <Route path="/" element={<RootRoute />} />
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
          <Route path="tracking" element={<Tracking />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
