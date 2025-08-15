import React, { createContext, useContext, useState } from 'react'

const RobotContext = createContext()

export const useRobot = () => {
  const context = useContext(RobotContext)
  if (!context) {
    throw new Error('useRobot must be used within a RobotProvider')
  }
  return context
}

export const RobotProvider = ({ children }) => {
  const [robots, setRobots] = useState([
    {
      robotId: 'robot_1',
      name: 'AssemblyBot Pro',
      type: 'Assembly',
      manufacturer: 'RoboTech Industries',
      performanceSpecs: {
        speed: '50 units/hour',
        accuracy: '99.8%',
        payload: '10kg'
      },
      compatibilityNotes: 'Compatible with standard conveyor systems'
    },
    {
      robotId: 'robot_2',
      name: 'WeldMaster 3000',
      type: 'Welding',
      manufacturer: 'Industrial Robotics Co',
      performanceSpecs: {
        speed: '30 welds/hour',
        accuracy: '99.9%',
        reach: '2.5m'
      },
      compatibilityNotes: 'Requires specialized ventilation system'
    }
  ])

  const [performanceLogs, setPerformanceLogs] = useState([
    {
      logId: 'log_1',
      robotId: 'robot_1',
      timestamp: '2024-01-20T10:00:00Z',
      metricType: 'uptime',
      value: 95.5,
      notes: 'Routine maintenance performed'
    },
    {
      logId: 'log_2',
      robotId: 'robot_1',
      timestamp: '2024-01-21T10:00:00Z',
      metricType: 'output',
      value: 480,
      notes: 'Normal operation'
    }
  ])

  const addRobot = (robot) => {
    setRobots(prev => [...prev, { 
      ...robot, 
      robotId: `robot_${Date.now()}` 
    }])
  }

  const addPerformanceLog = (log) => {
    setPerformanceLogs(prev => [...prev, { 
      ...log, 
      logId: `log_${Date.now()}`,
      timestamp: new Date().toISOString()
    }])
  }

  return (
    <RobotContext.Provider value={{
      robots,
      setRobots,
      addRobot,
      performanceLogs,
      addPerformanceLog
    }}>
      {children}
    </RobotContext.Provider>
  )
}