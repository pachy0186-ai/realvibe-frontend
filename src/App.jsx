import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Loader2, Home, MessageSquare, TrendingUp } from 'lucide-react'
import './App.css'

function App() {
  const [leadInfo, setLeadInfo] = useState('')
  const [qualification, setQualification] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleQualifyLead = async () => {
    if (!leadInfo.trim()) {
      setError('Please enter lead information')
      return
    }

    setLoading(true)
    setError('')
    setQualification('')

    try {
      const response = await fetch('https://realvibe-backend.onrender.com/qualify_lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          lead_info: leadInfo
        })
      })

      const data = await response.json()

      if (response.ok) {
        setQualification(data.qualification)
      } else {
        setError(data.error || 'An error occurred')
      }
    } catch (err) {
      setError('Failed to connect to the backend. Make sure the Flask server is running.')
    } finally {
      setLoading(false)
    }
  }

  const getQualificationBadge = (text) => {
    const lowerText = text.toLowerCase()
    if (lowerText.includes('hot')) {
      return <Badge className="bg-red-500 text-white">Hot Lead</Badge>
    } else if (lowerText.includes('warm')) {
      return <Badge className="bg-yellow-500 text-white">Warm Lead</Badge>
    } else if (lowerText.includes('cold')) {
      return <Badge className="bg-blue-500 text-white">Cold Lead</Badge>
    }
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Home className="h-8 w-8 text-indigo-600 mr-2" />
            <h1 className="text-4xl font-bold text-gray-900">RealVibe AI Marketing</h1>
          </div>
          <p className="text-xl text-gray-600">The RealVibe Lead Qualifier</p>
          <p className="text-sm text-gray-500 mt-2">AI-powered lead qualification for real estate professionals</p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageSquare className="h-5 w-5 mr-2 text-indigo-600" />
                Lead Information
              </CardTitle>
              <CardDescription>
                Enter details about your potential real estate lead
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="lead-info">Lead Details</Label>
                <Textarea
                  id="lead-info"
                  placeholder="Example: John Smith, looking for a 3-bedroom house in downtown area, budget $300k-400k, needs to move within 2 months, pre-approved for mortgage..."
                  value={leadInfo}
                  onChange={(e) => setLeadInfo(e.target.value)}
                  className="min-h-32"
                />
              </div>
              <Button 
                onClick={handleQualifyLead} 
                disabled={loading || !leadInfo.trim()}
                className="w-full"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Qualifying Lead...
                  </>
                ) : (
                  <>
                    <TrendingUp className="mr-2 h-4 w-4" />
                    Qualify Lead
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-indigo-600" />
                Qualification Results
              </CardTitle>
              <CardDescription>
                AI-powered analysis of your lead
              </CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4">
                  <p className="text-red-800 text-sm">{error}</p>
                </div>
              )}
              
              {qualification && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-500">Lead Status:</span>
                    {getQualificationBadge(qualification)}
                  </div>
                  <div className="bg-gray-50 rounded-md p-4">
                    <h4 className="font-medium text-gray-900 mb-2">Analysis:</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">{qualification}</p>
                  </div>
                </div>
              )}
              
              {!qualification && !error && !loading && (
                <div className="text-center py-8">
                  <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Enter lead information and click "Qualify Lead" to get started</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Features Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <Card className="text-center">
            <CardContent className="pt-6">
              <MessageSquare className="h-8 w-8 text-indigo-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">24/7 Lead Qualification</h3>
              <p className="text-sm text-gray-600">AI-powered chatbot that never sleeps, qualifying leads around the clock</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="pt-6">
              <TrendingUp className="h-8 w-8 text-indigo-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Smart Prioritization</h3>
              <p className="text-sm text-gray-600">Automatically categorizes leads as hot, warm, or cold for better focus</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="pt-6">
              <Home className="h-8 w-8 text-indigo-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Real Estate Focused</h3>
              <p className="text-sm text-gray-600">Specialized for real estate professionals and their unique needs</p>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 py-6 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            RealVibe AI Marketing - Empowering Real Estate Professionals with AI
          </p>
          <p className="text-xs text-gray-400 mt-1">
            $49/month after 30-day free trial
          </p>
        </div>
      </div>
    </div>
  )
}

export default App

