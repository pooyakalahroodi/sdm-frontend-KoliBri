// src/app/layout/AppLayout.tsx
import React, { useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

// If you don't have @types/materialize-css installed:
declare const M: any;

export default function AppLayout() {
  const navigate = useNavigate();

  useEffect(() => {
    const elems = document.querySelectorAll('.sidenav');
    M?.Sidenav?.init(elems);
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'active' : '';

  const closeMobileNav = () => {
    try {
      const inst = M?.Sidenav?.getInstance(document.getElementById('mobile-nav')!);
      inst?.close();
    } catch {}
  };

  function handleLogout(e: React.MouseEvent) {
    e.preventDefault();
    M?.toast?.({ html: 'Logged out', classes: 'blue-grey darken-1' });
    navigate('/home'); // adjust as needed
  }

  return (
    <>
      {/* Top navbar */}
      <nav className="nav-wrapper indigo darken-3">
        <div className="container">
          <NavLink to="/home" className="brand-logo">Device Management</NavLink>

          <a href="#!" data-target="mobile-nav" className="sidenav-trigger" aria-label="Open navigation">
            <i className="material-icons">menu</i>
          </a>

          <ul className="right hide-on-med-and-down">
            <li><NavLink to="/home" className={linkClass} end>Home</NavLink></li>
            <li><NavLink to="/devices" className={linkClass} end>Devices</NavLink></li>
            <li><NavLink to="/users" className={linkClass}>Users</NavLink></li>
            <li><NavLink to="/departments" className={linkClass}>Departments</NavLink></li>
            <li>
              <button className="btn waves-effect waves-light red darken-1" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile sidenav */}
      <ul className="sidenav blue-grey darken-4" id="mobile-nav">
        <li><NavLink to="/home" className="white-text waves-effect" onClick={closeMobileNav}>Home</NavLink></li>
        <li><NavLink to="/devices" className="white-text waves-effect" onClick={closeMobileNav}>Devices</NavLink></li>
        <li><NavLink to="/users" className="white-text waves-effect" onClick={closeMobileNav}>Users</NavLink></li>
        <li><NavLink to="/departments" className="white-text waves-effect" onClick={closeMobileNav}>Departments</NavLink></li>
        <li className="divider" />
        <li>
          <a href="#!" className="btn teal accent-4" onClick={(e) => { closeMobileNav(); handleLogout(e); }}>
            Logout
          </a>
        </li>
      </ul>

      {/* Page wrapper: section → container → card → card-content */}
      <main className="section grey lighten-5">
        <div className="container">
          <div className="card z-depth-1" style={{ borderRadius: 12 }}>
            <div className="card-content">
              <Outlet />
            </div>
            {/* Optional global footer — keep empty if you want per-page footers */}
            {/* <div className="card-action" /> */}
          </div>
        </div>
      </main>
    </>
  );
}
