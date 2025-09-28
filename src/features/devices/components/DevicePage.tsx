// src/features/devices/components/DevicesPage.tsx
import React from 'react';
import DeviceForm from './DeviceForm';
import DevicesTable from './DeviceTable';
import { useDevicesQuery } from '../hooks';

export default function DevicesPage() {
  const { isLoading, isFetching } = useDevicesQuery();
  const loading = isLoading || isFetching;

  return (
    <>
      <span className="card-title indigo-text text-darken-3">Devices</span>

      {/* Header */}
      <div className="row" style={{ marginBottom: 0 }}>
        <div className="col s12 m6" />
        <div className="col s12 m6 right-align">
          {loading && (
            <div
              className="preloader-wrapper small active"
              aria-label="loading"
              role="status"
              style={{ verticalAlign: 'middle' }}
            >
              <div className="spinner-layer spinner-blue-only">
                <div className="circle-clipper left"><div className="circle" /></div>
                <div className="gap-patch"><div className="circle" /></div>
                <div className="circle-clipper right"><div className="circle" /></div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="divider" />

      {/* Add Device */}
      <div className="section" style={{ paddingTop: 16 }}>
        <DeviceForm />
      </div>

      <div className="divider" />

      {/* Table */}
      <div className="section" style={{ paddingTop: 16 }}>
        <DevicesTable />
      </div>
    </>
  );
}
