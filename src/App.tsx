import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home';
import Login from '@/pages/admin/Login';
import AdminLayout from '@/pages/admin/AdminLayout';
import Messages from '@/pages/admin/Messages';
import Media from '@/pages/admin/Media';
import HeroEditor from '@/pages/admin/HeroEditor';
import SettingsPage from '@/pages/admin/SettingsPage';
import ProtectedRoute from '@/pages/admin/ProtectedRoute';

export default function App() {
  return (
    <BrowserRouter>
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
