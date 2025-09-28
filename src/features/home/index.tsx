// src/features/home/index.tsx
import React from 'react';
import { NavLink } from 'react-router-dom';

type SparklineProps = { data: number[]; width?: number; height?: number; stroke?: string };
function Sparkline({ data, width = 140, height = 40, stroke = '#42a5f5' }: SparklineProps) {
  if (!data.length) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const dx = width / (data.length - 1);
  const norm = (v: number) => (max === min ? height / 2 : height - ((v - min) / (max - min)) * height);
  const d = data.map((v, i) => `${i === 0 ? 'M' : 'L'} ${i * dx} ${norm(v)}`).join(' ');
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label="sparkline">
      <path d={d} fill="none" stroke={stroke} strokeWidth="2" />
    </svg>
  );
}

export default function HomePage() {
  // sample data (replace with real stats later)
  const stats = {
    totalDevices: 248,
    active: 198,
    inRepair: 12,
    users: 73,
  };
  const weeklyNewDevices = [3, 5, 4, 8, 6, 7, 9];
  const utilization = [72, 74, 70, 78, 81, 79, 82];

  return (
    <section className="section">
      <div className="container">

        {/* Header */}
        <div className="row">
          <div className="col s12">
            <h4 className="grey-text text-darken-3" style={{ marginTop: 0 }}>Dashboard</h4>
            <span className="grey-text">Quick overview of your fleet</span>
          </div>
        </div>

        {/* KPI cards */}
        <div className="row">
          <div className="col s12 m6 l3">
            <div className="card z-depth-1" style={{ borderRadius: 12 }}>
              <div className="card-content">
                <span className="card-title" style={{ fontSize: 18 }}>
                  <i className="material-icons left">devices</i>Total Devices
                </span>
                <h5 style={{ marginTop: 8 }}>{stats.totalDevices}</h5>
              </div>
              <div className="card-action">
                <NavLink to="/devices">View</NavLink>
              </div>
            </div>
          </div>

          <div className="col s12 m6 l3">
            <div className="card z-depth-1" style={{ borderRadius: 12 }}>
              <div className="card-content">
                <span className="card-title" style={{ fontSize: 18 }}>
                  <i className="material-icons left">check_circle</i>Active
                </span>
                <h5 style={{ marginTop: 8 }}>{stats.active}</h5>
              </div>
              <div className="card-action">
                <span className="grey-text">This week</span>
              </div>
            </div>
          </div>

          <div className="col s12 m6 l3">
            <div className="card z-depth-1" style={{ borderRadius: 12 }}>
              <div className="card-content">
                <span className="card-title" style={{ fontSize: 18 }}>
                  <i className="material-icons left">build</i>In Repair
                </span>
                <h5 style={{ marginTop: 8 }}>{stats.inRepair}</h5>
              </div>
              <div className="card-action">
                <span className="grey-text">Service center</span>
              </div>
            </div>
          </div>

          <div className="col s12 m6 l3">
            <div className="card z-depth-1" style={{ borderRadius: 12 }}>
              <div className="card-content">
                <span className="card-title" style={{ fontSize: 18 }}>
                  <i className="material-icons left">people</i>Users
                </span>
                <h5 style={{ marginTop: 8 }}>{stats.users}</h5>
              </div>
              <div className="card-action">
                <NavLink to="/users">Manage</NavLink>
              </div>
            </div>
          </div>
        </div>

        {/* Charts / Trends */}
        <div className="row">
          <div className="col s12 l6">
            <div className="card z-depth-1" style={{ borderRadius: 12 }}>
              <div className="card-content">
                <span className="card-title">Weekly New Devices</span>
                <Sparkline data={weeklyNewDevices} />
              </div>
            </div>
          </div>
          <div className="col s12 l6">
            <div className="card z-depth-1" style={{ borderRadius: 12 }}>
              <div className="card-content">
                <span className="card-title">Utilization %</span>
                <Sparkline data={utilization} stroke="#66bb6a" />
              </div>
            </div>
          </div>
        </div>

        {/* Devices by status + Recent activity */}
        <div className="row">
          <div className="col s12 l6">
            <div className="card z-depth-1" style={{ borderRadius: 12 }}>
              <div className="card-content">
                <span className="card-title">Devices by Status</span>
                <div className="chip">Active <span className="badge">198</span></div>
                <div className="chip">Inactive <span className="badge">30</span></div>
                <div className="chip">Lost <span className="badge">2</span></div>
                <div className="chip">Damaged <span className="badge">6</span></div>
                <div className="chip">Retired <span className="badge">12</span></div>
              </div>
            </div>
          </div>

          <div className="col s12 l6">
            <div className="card z-depth-1" style={{ borderRadius: 12 }}>
              <div className="card-content">
                <span className="card-title">Recent Activity</span>
                <ul className="collection">
                  <li className="collection-item">MacBook Pro added • SN 8XZ13</li>
                  <li className="collection-item">Pixel 7 assigned to Alice</li>
                  <li className="collection-item">iPad Air moved to Warehouse A</li>
                  <li className="collection-item">ThinkPad set to Repair</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
