import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input, Select } from '../components/ui/Input'
import { Alert, AlertDescription } from '../components/ui/Alert'
import { Bot, Loader2 } from 'lucide-react'
import { useRobot } from '../contexts/RobotContext'

const RobotSelector = () => {
  const { robots } = useRobot()
  const [formData, setFormData] = useState({
    industry: '',
    processType: '',
    budget: '',
    spaceConstraints: '',
    existingEquipment: ''
  })
  const [recommendations, setRecommendations] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const generateRecommendations = async () => {
    setIsLoading(true)
    
    // Simulate AI analysis
    setTimeout(() => {
      const mockRecommendations = [
        {
          robot: robots[0],
          score: 95,
          reasons: [
            'Perfect match for manufacturing processes',
            'Within specified budget range',
            'Compatible with existing conveyor systems'
          ]
        },
        {
          robot: robots[1],
          score: 78,
          reasons: [
            'Good for specialized welding tasks',
            'Requires additional ventilation setup',
            'Higher initial investment but excellent ROI'
          ]
        }
      ]
      setRecommendations(mockRecommendations)
      setIsLoading(false)
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-display text-gray-900">Robot Selection Advisor</h1>
        <p className="text-body text-gray-600 mt-2">
          Let us help you find the perfect robotics solution for your business needs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Selection Form */}
        <Card>
          <CardHeader>
            <CardTitle>Business Requirements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Industry</label>
              <Select
                value={formData.industry}
                onChange={(e) => handleInputChange('industry', e.target.value)}
              >
                <option value="">Select your industry</option>
                <option value="manufacturing">Manufacturing</option>
                <option value="automotive">Automotive</option>
                <option value="electronics">Electronics</option>
                <option value="food">Food & Beverage</option>
                <option value="healthcare">Healthcare</option>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Process Type</label>
              <Select
                value={formData.processType}
                onChange={(e) => handleInputChange('processType', e.target.value)}
              >
                <option value="">Select process type</option>
                <option value="assembly">Assembly</option>
                <option value="welding">Welding</option>
                <option value="painting">Painting</option>
                <option value="packaging">Packaging</option>
                <option value="quality_control">Quality Control</option>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Budget Range</label>
              <Select
                value={formData.budget}
                onChange={(e) => handleInputChange('budget', e.target.value)}
              >
                <option value="">Select budget range</option>
                <option value="under_50k">Under $50,000</option>
                <option value="50k_100k">$50,000 - $100,000</option>
                <option value="100k_250k">$100,000 - $250,000</option>
                <option value="over_250k">Over $250,000</option>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Space Constraints</label>
              <Input
                placeholder="Describe your workspace limitations"
                value={formData.spaceConstraints}
                onChange={(e) => handleInputChange('spaceConstraints', e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Existing Equipment</label>
              <Input
                placeholder="List current equipment and systems"
                value={formData.existingEquipment}
                onChange={(e) => handleInputChange('existingEquipment', e.target.value)}
              />
            </div>

            <Button 
              onClick={generateRecommendations}
              disabled={!formData.industry || !formData.processType || isLoading}
              className="w-full"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Bot className="mr-2 h-4 w-4" />
                  Get Recommendations
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <div className="space-y-4">
          {recommendations.length > 0 && (
            <div>
              <h2 className="text-heading text-gray-900 mb-4">Recommended Robots</h2>
              {recommendations.map((recommendation, index) => (
                <Card key={index} className="mb-4">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{recommendation.robot.name}</span>
                      <span className="text-sm bg-accent-100 text-accent-700 px-2 py-1 rounded">
                        {recommendation.score}% Match
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-600">
                          <strong>Type:</strong> {recommendation.robot.type}
                        </p>
                        <p className="text-sm text-gray-600">
                          <strong>Manufacturer:</strong> {recommendation.robot.manufacturer}
                        </p>
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium mb-2">Why this robot:</p>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {recommendation.reasons.map((reason, idx) => (
                            <li key={idx} className="flex items-start">
                              <span className="text-accent-500 mr-2">•</span>
                              {reason}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {!isLoading && recommendations.length === 0 && (
            <Alert>
              <AlertDescription>
                Fill out the form on the left to get personalized robot recommendations based on your business needs.
              </AlertDescription>
            </Alert>
          )}
        </div>
      </div>
    </div>
  )
}

export default RobotSelector