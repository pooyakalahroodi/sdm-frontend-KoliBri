// src/routes/AppRoutes.tsx (or wherever you define routes)
import React, { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AppLayout from '../app/layout/AppLayout';

const HomePage    = lazy(() => import('../features/home'));
const DevicesPage = lazy(() => import('../features/devices'));
const UsersPage   = lazy(() => import('../features/users'));

function Fallback() {
  return (
    <div className="center-align" style={{ padding: 24 }}>
      <div className="preloader-wrapper active">
        <div className="spinner-layer spinner-blue-only">
          <div className="circle-clipper left"><div className="circle" /></div>
          <div className="gap-patch"><div className="circle" /></div>
          <div className="circle-clipper right"><div className="circle" /></div>
        </div>
      </div>
    </div>
  );
}

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <Suspense fallback={<Fallback />}><HomePage /></Suspense> },
      { path: 'home',   element: <Suspense fallback={<Fallback />}><HomePage /></Suspense> },
      { path: 'devices', element: <Suspense fallback={<Fallback />}><DevicesPage /></Suspense> },
      { path: 'users',   element: <Suspense fallback={<Fallback />}><UsersPage /></Suspense> },
      // add departments / protocols later
    ],
  },
]);

export function AppRoutes() {
  return <RouterProvider router={router} />;
}