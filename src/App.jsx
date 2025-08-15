import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Sidebar from './components/layout/Sidebar'
import Dashboard from './pages/Dashboard'
import RobotSelector from './pages/RobotSelector'
import WorkflowGuide from './pages/WorkflowGuide'
import Analytics from './pages/Analytics'
import MaintenanceAlerts from './pages/MaintenanceAlerts'
import { UserProvider } from './contexts/UserContext'
import { RobotProvider } from './contexts/RobotContext'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <UserProvider>
      <RobotProvider>
        <div className="min-h-screen bg-background">
          <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          <div className="flex">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <main className="flex-1 lg:ml-64">
              <div className="container py-lg">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/robot-selector" element={<RobotSelector />} />
                  <Route path="/workflow-guide" element={<WorkflowGuide />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/maintenance" element={<MaintenanceAlerts />} />
                </Routes>
              </div>
            </main>
          </div>
        </div>
      </RobotProvider>
    </UserProvider>
  )
}

export default App