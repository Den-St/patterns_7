import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import AdminPage from './pages/AdminPage';
import SuperAdminPage from './pages/SuperAdminPage';
import UserPage from './pages/UserPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: '1rem', background: '#333', display: 'flex', gap: '1rem' }}>
        <Link to="/" style={{ color: 'white' }}>User</Link>
        <Link to="/admin" style={{ color: 'white' }}>Admin</Link>
        <Link to="/super-admin" style={{ color: 'white' }}>Super Admin</Link>
      </nav>
      <Routes>
        <Route path="/" element={<UserPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/super-admin" element={<SuperAdminPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
