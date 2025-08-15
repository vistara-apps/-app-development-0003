import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input, Select } from '../components/ui/Input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/Tabs'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Clock, DollarSign, Activity } from 'lucide-react'
import { useRobot } from '../contexts/RobotContext'

const Analytics = () => {
  const { robots, performanceLogs, addPerformanceLog } = useRobot()
  const [newMetric, setNewMetric] = useState({
    robotId: '',
    metricType: '',
    value: '',
    notes: ''
  })

  // Mock data for charts
  const uptimeData = [
    { date: '2024-01-01', uptime: 95.2 },
    { date: '2024-01-02', uptime: 97.1 },
    { date: '2024-01-03', uptime: 93.8 },
    { date: '2024-01-04', uptime: 98.5 },
    { date: '2024-01-05', uptime: 96.3 },
    { date: '2024-01-06', uptime: 99.1 },
    { date: '2024-01-07', uptime: 94.7 }
  ]

  const outputData = [
    { month: 'Jan', output: 1200 },
    { month: 'Feb', output: 1350 },
    { month: 'Mar', output: 1180 },
    { month: 'Apr', output: 1420 },
    { month: 'May', output: 1380 },
    { month: 'Jun', output: 1550 }
  ]

  const robotDistribution = [
    { name: 'Assembly', value: 40, color: '#3b82f6' },
    { name: 'Welding', value: 30, color: '#10b981' },
    { name: 'Packaging', value: 20, color: '#f59e0b' },
    { name: 'Quality Control', value: 10, color: '#ef4444' }
  ]

  const handleAddMetric = () => {
    if (newMetric.robotId && newMetric.metricType && newMetric.value) {
      addPerformanceLog({
        robotId: newMetric.robotId,
        metricType: newMetric.metricType,
        value: parseFloat(newMetric.value),
        notes: newMetric.notes
      })
      setNewMetric({ robotId: '', metricType: '', value: '', notes: '' })
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-display text-gray-900">Performance Analytics</h1>
        <p className="text-body text-gray-600 mt-2">
          Track and analyze the performance of your robotics systems.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Uptime</CardTitle>
            <TrendingUp className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">96.4%</div>
            <p className="text-xs text-muted-foreground">
              +2.1% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Output/Hour</CardTitle>
            <Activity className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,347</div>
            <p className="text-xs text-muted-foreground">
              +12.5% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cost Savings</CardTitle>
            <DollarSign className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$24,500</div>
            <p className="text-xs text-muted-foreground">
              Monthly savings
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Downtime</CardTitle>
            <Clock className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.2h</div>
            <p className="text-xs text-muted-foreground">
              This week
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <Tabs defaultValue="uptime">
        <TabsList>
          <TabsTrigger value="uptime">Uptime Trends</TabsTrigger>
          <TabsTrigger value="output">Output Analysis</TabsTrigger>
          <TabsTrigger value="distribution">Robot Distribution</TabsTrigger>
          <TabsTrigger value="data-entry">Data Entry</TabsTrigger>
        </TabsList>

        <TabsContent value="uptime">
          <Card>
            <CardHeader>
              <CardTitle>Uptime Percentage Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={uptimeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[90, 100]} />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="uptime" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    dot={{ fill: '#3b82f6' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="output">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Output Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={outputData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="output" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="distribution">
          <Card>
            <CardHeader>
              <CardTitle>Robot Type Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={robotDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {robotDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="data-entry">
          <Card>
            <CardHeader>
              <CardTitle>Add Performance Data</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Robot</label>
                  <Select
                    value={newMetric.robotId}
                    onChange={(e) => setNewMetric(prev => ({ ...prev, robotId: e.target.value }))}
                  >
                    <option value="">Select robot</option>
                    {robots.map(robot => (
                      <option key={robot.robotId} value={robot.robotId}>
                        {robot.name}
                      </option>
                    ))}
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Metric Type</label>
                  <Select
                    value={newMetric.metricType}
                    onChange={(e) => setNewMetric(prev => ({ ...prev, metricType: e.target.value }))}
                  >
                    <option value="">Select metric</option>
                    <option value="uptime">Uptime (%)</option>
                    <option value="output">Output (units)</option>
                    <option value="error_rate">Error Rate (%)</option>
                    <option value="efficiency">Efficiency (%)</option>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Value</label>
                  <Input
                    type="number"
                    placeholder="Enter value"
                    value={newMetric.value}
                    onChange={(e) => setNewMetric(prev => ({ ...prev, value: e.target.value }))}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Notes</label>
                  <Input
                    placeholder="Optional notes"
                    value={newMetric.notes}
                    onChange={(e) => setNewMetric(prev => ({ ...prev, notes: e.target.value }))}
                  />
                </div>
              </div>

              <Button onClick={handleAddMetric} disabled={!newMetric.robotId || !newMetric.metricType || !newMetric.value}>
                Add Performance Data
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default Analytics