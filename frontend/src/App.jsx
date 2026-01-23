import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import ProjectList from './pages/ProjectList';
import ProjectDetails from './pages/ProjectDetails';
import VersionDetails from './pages/VersionDetails';
import { LayoutDashboard, Folder, ShieldAlert, FileBarChart, Menu, X, BookOpen, Clock, User, Calendar, History, Plus, Hash, FileCode, CheckCircle, GitCommit, ArrowRight, ArrowLeft, AlertCircle, CheckCircle2 } from 'lucide-react';
import './App.css';

const PlaceholderPage = ({ title, icon: Icon }) => (
  <div style={{ textAlign: 'center', padding: '4rem 2rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--card)' }}>
    <Icon size={48} style={{ color: 'var(--muted)', marginBottom: '1.5rem' }} />
    <h1 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>{title}</h1>
    <p className="text-muted" style={{ maxWidth: 400, margin: '0 auto' }}>
      This feature is currently under development. Check back soon for updates!
    </p>
  </div>
);

const Sidebar = ({ isOpen, toggle }) => {
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <Link to="/" className="sidebar-logo" onClick={() => toggle(false)}>
            Version Sage
          </Link>
        </div>
        <nav className="sidebar-nav">
          <Link to="/" className={`nav-item ${isActive('/') ? 'active' : ''}`} onClick={() => toggle(false)}>
            <LayoutDashboard size={18} className="nav-icon" />
            Dashboard
          </Link>
          <Link to="/projects" className={`nav-item ${isActive('/projects') ? 'active' : ''}`} onClick={() => toggle(false)}>
            <Folder size={18} className="nav-icon" />
            Projects
          </Link>
          <Link to="/scans" className={`nav-item ${isActive('/scans') ? 'active' : ''}`} onClick={() => toggle(false)}>
            <ShieldAlert size={18} className="nav-icon" />
            Scans
          </Link>
          <Link to="/reports" className={`nav-item ${isActive('/reports') ? 'active' : ''}`} onClick={() => toggle(false)}>
            <FileBarChart size={18} className="nav-icon" />
            Reports
          </Link>
          <div style={{ margin: '1rem 0', borderTop: '1px solid var(--border)' }} />
          <a href="#" className="nav-item" onClick={() => toggle(false)}>
            <BookOpen size={18} className="nav-icon" />
            Guides
          </a>
        </nav>
        <div style={{ padding: '1rem', borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0.75rem' }}>
            <div style={{ width: 24, height: 24, borderRadius: '50%', backgroundColor: 'var(--muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>JD</div>
            <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--foreground)' }}>John Doe</div>
          </div>
        </div>
      </aside>
      {isOpen && <div className="mobile-overlay" onClick={() => toggle(false)} style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 90
      }} />}
    </>
  );
};

function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="app-layout">
        <header className="mobile-header">
          <button className="mobile-menu-btn" onClick={() => setSidebarOpen(true)}>
            <Menu size={24} />
          </button>
          <Link to="/" className="sidebar-logo thin-logo">Version Sage</Link>
          <div style={{ width: 40 }} /> {/* Spacer */}
        </header>

        <Sidebar isOpen={isSidebarOpen} toggle={setSidebarOpen} />

        <main className="main-content">
          <div className="page-container">
            <Routes>
              <Route path="/" element={<PlaceholderPage title="Dashboard" icon={LayoutDashboard} />} />
              <Route path="/projects" element={<ProjectList />} />
              <Route path="/projects/:projectId" element={<ProjectDetails />} />
              <Route path="/versions/:versionId" element={<VersionDetails />} />
              <Route path="/scans" element={<PlaceholderPage title="Scans" icon={ShieldAlert} />} />
              <Route path="/reports" element={<PlaceholderPage title="Reports" icon={FileBarChart} />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
