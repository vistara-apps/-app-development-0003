import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Bot, TrendingUp, Clock, AlertTriangle, BarChart3, Workflow } from 'lucide-react'
import { useRobot } from '../contexts/RobotContext'
import { useUser } from '../contexts/UserContext'
import { Link } from 'react-router-dom'

const Dashboard = () => {
  const { robots, performanceLogs } = useRobot()
  const { user, integrationProjects } = useUser()

  const activeRobots = robots.length
  const avgUptime = performanceLogs
    .filter(log => log.metricType === 'uptime')
    .reduce((sum, log) => sum + log.value, 0) / Math.max(performanceLogs.filter(log => log.metricType === 'uptime').length, 1)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-display text-gray-900">Dashboard</h1>
        <p className="text-body text-gray-600 mt-2">
          Welcome back! Here's an overview of your robotics operations.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Robots</CardTitle>
            <Bot className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeRobots}</div>
            <p className="text-xs text-muted-foreground">
              +1 from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Uptime</CardTitle>
            <TrendingUp className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgUptime.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              +2.1% from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Integration Projects</CardTitle>
            <Clock className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{integrationProjects.length}</div>
            <p className="text-xs text-muted-foreground">
              1 in progress
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">
              1 maintenance due
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link to="/robot-selector">
              <Button className="w-full justify-start" variant="outline">
                <Bot className="mr-2 h-4 w-4" />
                Find New Robots
              </Button>
            </Link>
            <Link to="/analytics">
              <Button className="w-full justify-start" variant="outline">
                <BarChart3 className="mr-2 h-4 w-4" />
                View Analytics
              </Button>
            </Link>
            <Link to="/workflow-guide">
              <Button className="w-full justify-start" variant="outline">
                <Workflow className="mr-2 h-4 w-4" />
                Integration Guide
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {performanceLogs.slice(-3).map((log) => {
                const robot = robots.find(r => r.robotId === log.robotId)
                return (
                  <div key={log.logId} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{robot?.name || 'Unknown Robot'}</p>
                      <p className="text-xs text-muted-foreground">
                        {log.metricType}: {log.value}{log.metricType === 'uptime' ? '%' : ''}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {new Date(log.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard