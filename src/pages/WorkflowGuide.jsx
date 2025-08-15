import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/Tabs'
import { ProgressIndicator } from '../components/ui/ProgressIndicator'
import { CheckCircle, Circle, FileText, Users, Wrench } from 'lucide-react'

const WorkflowGuide = () => {
  const [completedSteps, setCompletedSteps] = useState(new Set())

  const toggleStep = (stepId) => {
    setCompletedSteps(prev => {
      const newSet = new Set(prev)
      if (newSet.has(stepId)) {
        newSet.delete(stepId)
      } else {
        newSet.add(stepId)
      }
      return newSet
    })
  }

  const preIntegrationSteps = [
    {
      id: 'assess_current',
      title: 'Assess Current Workflow',
      description: 'Document existing processes and identify integration points'
    },
    {
      id: 'safety_review',
      title: 'Safety Assessment',
      description: 'Conduct workplace safety evaluation and plan protective measures'
    },
    {
      id: 'space_prep',
      title: 'Workspace Preparation',
      description: 'Prepare physical space and ensure proper infrastructure'
    },
    {
      id: 'team_brief',
      title: 'Team Briefing',
      description: 'Brief team members on upcoming changes and their roles'
    }
  ]

  const trainingSteps = [
    {
      id: 'safety_training',
      title: 'Safety Training',
      description: 'Complete mandatory safety training for robot operation'
    },
    {
      id: 'basic_operation',
      title: 'Basic Operation',
      description: 'Learn fundamental robot operation procedures'
    },
    {
      id: 'maintenance_basics',
      title: 'Maintenance Basics',
      description: 'Understand routine maintenance requirements'
    },
    {
      id: 'troubleshooting',
      title: 'Troubleshooting',
      description: 'Learn common issues and resolution procedures'
    }
  ]

  const integrationSteps = [
    {
      id: 'installation',
      title: 'Robot Installation',
      description: 'Install and configure robot hardware'
    },
    {
      id: 'calibration',
      title: 'System Calibration',
      description: 'Calibrate robot for your specific workflow'
    },
    {
      id: 'testing',
      title: 'Integration Testing',
      description: 'Test robot integration with existing systems'
    },
    {
      id: 'go_live',
      title: 'Go Live',
      description: 'Begin production operations with continuous monitoring'
    }
  ]

  const StepList = ({ steps, icon: Icon }) => (
    <div className="space-y-3">
      {steps.map((step) => (
        <div
          key={step.id}
          className="flex items-start gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
          onClick={() => toggleStep(step.id)}
        >
          {completedSteps.has(step.id) ? (
            <CheckCircle className="h-5 w-5 text-accent-500 mt-0.5" />
          ) : (
            <Circle className="h-5 w-5 text-gray-300 mt-0.5" />
          )}
          <div className="flex-1">
            <h4 className="font-medium text-gray-900">{step.title}</h4>
            <p className="text-sm text-gray-600">{step.description}</p>
          </div>
          <Icon className="h-4 w-4 text-gray-400 mt-0.5" />
        </div>
      ))}
    </div>
  )

  const totalSteps = preIntegrationSteps.length + trainingSteps.length + integrationSteps.length
  const completedCount = completedSteps.size
  const progressPercentage = (completedCount / totalSteps) * 100

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-display text-gray-900">Workflow Integration Guide</h1>
        <p className="text-body text-gray-600 mt-2">
          Step-by-step guidance for integrating robotics into your existing workflows.
        </p>
      </div>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Integration Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Overall Progress</span>
              <span>{completedCount} of {totalSteps} steps completed</span>
            </div>
            <ProgressIndicator value={progressPercentage} max={100} />
          </div>
        </CardContent>
      </Card>

      {/* Integration Phases */}
      <Tabs defaultValue="pre-integration">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="pre-integration">Pre-Integration</TabsTrigger>
          <TabsTrigger value="training">Training</TabsTrigger>
          <TabsTrigger value="integration">Integration</TabsTrigger>
        </TabsList>

        <TabsContent value="pre-integration" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Pre-Integration Checklist
              </CardTitle>
            </CardHeader>
            <CardContent>
              <StepList steps={preIntegrationSteps} icon={FileText} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="training" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Team Training Program
              </CardTitle>
            </CardHeader>
            <CardContent>
              <StepList steps={trainingSteps} icon={Users} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integration" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5" />
                Technical Integration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <StepList steps={integrationSteps} icon={Wrench} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Resources */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Resources</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="justify-start h-auto p-4">
              <div className="text-left">
                <div className="font-medium">Safety Guidelines PDF</div>
                <div className="text-sm text-gray-600">Comprehensive safety protocols</div>
              </div>
            </Button>
            <Button variant="outline" className="justify-start h-auto p-4">
              <div className="text-left">
                <div className="font-medium">Training Videos</div>
                <div className="text-sm text-gray-600">Video tutorials and demos</div>
              </div>
            </Button>
            <Button variant="outline" className="justify-start h-auto p-4">
              <div className="text-left">
                <div className="font-medium">Best Practices Guide</div>
                <div className="text-sm text-gray-600">Industry best practices</div>
              </div>
            </Button>
            <Button variant="outline" className="justify-start h-auto p-4">
              <div className="text-left">
                <div className="font-medium">Support Contact</div>
                <div className="text-sm text-gray-600">Get help from experts</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default WorkflowGuide