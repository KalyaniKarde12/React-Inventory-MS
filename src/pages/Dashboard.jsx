// Dashboard.jsx
import React from 'react'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
    <div style={{ display: 'flex' }}>
      {/* Sidebar */}
      <div style={{ position: 'fixed', top: 0, left: 0, height: '100%', width: '250px', zIndex: 100 }}>
        <Sidebar />
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, marginLeft: '250px', padding: '20px', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
        <Outlet />
      </div>
    </div>
  )
}

export default Dashboard
