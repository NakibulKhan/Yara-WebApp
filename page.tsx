import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Shield, Users, BarChart3 } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Brain className="h-8 w-8 text-indigo-600 mr-2" />
              <h1 className="text-2xl font-bold text-gray-900">YaRa</h1>
            </div>
            <div className="space-x-4">
              <Link href="/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link href="/signup">
                <Button>Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Understanding Your Mental Health</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get insights into common mental health conditions through our comprehensive assessment tool. Track your
            symptoms, manage your history, and get statistical analysis of potential conditions.
          </p>
          <div className="mt-8">
            <Link href="/signup">
              <Button size="lg" className="mr-4">
                Start Assessment
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg">
                Login to Continue
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <Card>
            <CardHeader>
              <Brain className="h-8 w-8 text-indigo-600 mb-2" />
              <CardTitle>Symptom Assessment</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Comprehensive symptom tracking for Depression, Anxiety, and PTSD</CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="h-8 w-8 text-indigo-600 mb-2" />
              <CardTitle>Medical History</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Track past trauma, medications, and psychiatrist consultations</CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <BarChart3 className="h-8 w-8 text-indigo-600 mb-2" />
              <CardTitle>Statistical Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Visual representation of assessment results and trends</CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="h-8 w-8 text-indigo-600 mb-2" />
              <CardTitle>AI Support</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Chat with our AI assistant for guidance and support</CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Disclaimer */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Disclaimer</h3>
          <p className="text-yellow-700">
            This tool is for educational and informational purposes only. It is not intended to diagnose, treat, cure,
            or prevent any mental health condition. Always consult with qualified healthcare professionals for proper
            diagnosis and treatment.
          </p>
        </div>
      </main>
    </div>
  )
}
