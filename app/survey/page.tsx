"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { SurveyForm } from "@/components/survey-form"
import { CheckCircle2 } from "lucide-react"

interface Survey {
  id: string
  title: string
  description: string
  topics: Array<{
    id: string
    name: string
    questions: Array<{
      id: string
      text: string
      type: "text" | "textarea" | "number" | "file"
      required: boolean
    }>
  }>
}

export default function SurveyPage() {
  const [survey, setSurvey] = useState<Survey | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const surveys = JSON.parse(localStorage.getItem("surveys") || "[]")
    if (surveys.length > 0) {
      setSurvey(surveys[surveys.length - 1])
    }
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading survey...</p>
        </div>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted">
        <header className="border-b border-border bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">O</span>
              </div>
              <span className="text-lg font-semibold text-foreground">Oakley ESG</span>
            </Link>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white border border-border rounded-lg p-12 text-center">
              <CheckCircle2 className="w-20 h-20 text-secondary mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-foreground mb-2">Thank You!</h2>
              <p className="text-muted-foreground text-lg mb-8">
                Your survey responses have been successfully submitted
              </p>
              <Link
                href="/results"
                className="inline-block px-8 py-3 bg-secondary text-secondary-foreground rounded-lg hover:opacity-90 transition font-medium"
              >
                View Results
              </Link>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      {/* Header */}
      <header className="border-b border-border bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">O</span>
            </div>
            <span className="text-lg font-semibold text-foreground">Oakley ESG</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <SurveyForm survey={survey} setSubmitted={setSubmitted} />
    </div>
  )
}
