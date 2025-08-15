import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: 'user_123',
    email: 'demo@robobench.com',
    subscriptionTier: 'basic',
    companySize: 'medium',
    industry: 'manufacturing'
  })

  const [integrationProjects, setIntegrationProjects] = useState([
    {
      projectId: 'proj_1',
      userId: 'user_123',
      robotId: 'robot_1',
      integrationStartDate: '2024-01-15',
      workflowChanges: ['automated_assembly', 'quality_control'],
      trainingMaterials: ['safety_guide.pdf', 'operation_manual.pdf']
    }
  ])

  const addIntegrationProject = (project) => {
    setIntegrationProjects(prev => [...prev, { 
      ...project, 
      projectId: `proj_${Date.now()}`,
      userId: user.userId 
    }])
  }

  return (
    <UserContext.Provider value={{
      user,
      setUser,
      integrationProjects,
      addIntegrationProject
    }}>
      {children}
    </UserContext.Provider>
  )
}