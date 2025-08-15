import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Alert, AlertDescription, AlertTitle } from '../components/ui/Alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/Tabs'
import { AlertTriangle, CheckCircle, Clock, Wrench, Calendar } from 'lucide-react'
import { useRobot } from '../contexts/RobotContext'

const MaintenanceAlerts = () => {
  const { robots } = useRobot()
  const [resolvedAlerts, setResolvedAlerts] = useState(new Set())

  const alerts = [
    {
      id: 'alert_1',
      robotId: 'robot_1',
      type: 'warning',
      title: 'Preventive Maintenance Due',
      description: 'AssemblyBot Pro is due for scheduled maintenance within 5 days',
      priority: 'medium',
      dueDate: '2024-01-25',
      category: 'scheduled'
    },
    {
      id: 'alert_2',
      robotId: 'robot_1',
      type: 'danger',
      title: 'Performance Degradation Detected',
      description: 'Output has decreased by 15% over the last 3 days',
      priority: 'high',
      dueDate: '2024-01-22',
      category: 'performance'
    },
    {
      id: 'alert_3',
      robotId: 'robot_2',
      type: 'info',
      title: 'Calibration Recommended',
      description: 'Minor accuracy variations detected, calibration recommended',
      priority: 'low',
      dueDate: '2024-01-30',
      category: 'calibration'
    }
  ]

  const maintenanceSchedule = [
    {
      id: 'sched_1',
      robotId: 'robot_1',
      task: 'Lubrication and Belt Check',
      frequency: 'Weekly',
      lastCompleted: '2024-01-15',
      nextDue: '2024-01-22'
    },
    {
      id: 'sched_2',
      robotId: 'robot_1',
      task: 'Full System Inspection',
      frequency: 'Monthly',
      lastCompleted: '2023-12-25',
      nextDue: '2024-01-25'
    },
    {
      id: 'sched_3',
      robotId: 'robot_2',
      task: 'Welding Head Calibration',
      frequency: 'Bi-weekly',
      lastCompleted: '2024-01-10',
      nextDue: '2024-01-24'
    }
  ]

  const resolveAlert = (alertId) => {
    setResolvedAlerts(prev => new Set([...prev, alertId]))
  }

  const getRobotName = (robotId) => {
    const robot = robots.find(r => r.robotId === robotId)
    return robot ? robot.name : 'Unknown Robot'
  }

  const activeAlerts = alerts.filter(alert => !resolvedAlerts.has(alert.id))
  const resolvedAlertsList = alerts.filter(alert => resolvedAlerts.has(alert.id))

  const AlertCard = ({ alert, onResolve, isResolved = false }) => (
    <Alert variant={alert.type} className="mb-4">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle className="flex items-center justify-between">
        <span>{alert.title}</span>
        <div className="flex items-center gap-2">
          <span className={`text-xs px-2 py-1 rounded ${
            alert.priority === 'high' ? 'bg-red-100 text-red-800' :
            alert.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
            'bg-blue-100 text-blue-800'
          }`}>
            {alert.priority} priority
          </span>
          {!isResolved && (
            <Button size="sm" variant="outline" onClick={() => onResolve(alert.id)}>
              Mark Resolved
            </Button>
          )}
        </div>
      </AlertTitle>
      <AlertDescription>
        <div className="mt-2">
          <p><strong>Robot:</strong> {getRobotName(alert.robotId)}</p>
          <p><strong>Issue:</strong> {alert.description}</p>
          <p><strong>Due Date:</strong> {new Date(alert.dueDate).toLocaleDateString()}</p>
        </div>
      </AlertDescription>
    </Alert>
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-display text-gray-900">Maintenance & Alerts</h1>
        <p className="text-body text-gray-600 mt-2">
          Monitor robot health and manage maintenance schedules proactively.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeAlerts.length}</div>
            <p className="text-xs text-muted-foreground">
              {activeAlerts.filter(a => a.priority === 'high').length} high priority
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Maintenance</CardTitle>
            <Calendar className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">
              Within next 7 days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Good</div>
            <p className="text-xs text-muted-foreground">
              Overall status
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="alerts">
        <TabsList>
          <TabsTrigger value="alerts">Active Alerts</TabsTrigger>
          <TabsTrigger value="schedule">Maintenance Schedule</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts">
          <div className="space-y-4">
            {activeAlerts.length > 0 ? (
              activeAlerts.map(alert => (
                <AlertCard 
                  key={alert.id} 
                  alert={alert} 
                  onResolve={resolveAlert}
                />
              ))
            ) : (
              <Card>
                <CardContent className="text-center py-8">
                  <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No Active Alerts</h3>
                  <p className="text-gray-600">All systems are running normally.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="schedule">
          <Card>
            <CardHeader>
              <CardTitle>Maintenance Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {maintenanceSchedule.map(task => (
                  <div key={task.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{task.task}</h4>
                      <span className="text-sm bg-primary-100 text-primary-700 px-2 py-1 rounded">
                        {task.frequency}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                      <div>
                        <strong>Robot:</strong> {getRobotName(task.robotId)}
                      </div>
                      <div>
                        <strong>Last Completed:</strong> {new Date(task.lastCompleted).toLocaleDateString()}
                      </div>
                      <div>
                        <strong>Next Due:</strong> {new Date(task.nextDue).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="mt-3">
                      <Button size="sm" variant="outline">
                        <Wrench className="mr-2 h-4 w-4" />
                        Complete Task
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Resolved Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              {resolvedAlertsList.length > 0 ? (
                <div className="space-y-4">
                  {resolvedAlertsList.map(alert => (
                    <AlertCard 
                      key={alert.id} 
                      alert={alert} 
                      isResolved={true}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 text-center py-8">
                  No resolved alerts yet.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default MaintenanceAlerts