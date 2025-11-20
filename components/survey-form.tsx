"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Confetti } from "@/components/confetti"
import { CheckCircle2, Upload, ChevronRight, ChevronLeft } from "lucide-react"

interface Question {
  id: string
  text: string
  type: "text" | "textarea" | "number" | "file" | "multiple_choice"
  required: boolean
  topic: string
  options?: string[]
}

interface Topic {
  id: string
  name: string
  questions: Question[]
}

interface SurveyFormProps {
  survey: {
    id: string
    title: string
    description: string
    topics: Topic[]
  } | null
}

export function SurveyForm({ survey }: SurveyFormProps) {
  const [currentTopicIndex, setCurrentTopicIndex] = useState(0)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [responses, setResponses] = useState<Record<string, string>>({})
  const [showConfetti, setShowConfetti] = useState(false)
  const [completed, setCompleted] = useState(false)

  if (!survey) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No survey available</p>
        </Card>
      </div>
    )
  }

  const currentTopic = survey.topics[currentTopicIndex]
  const currentQuestion = currentTopic?.questions[currentQuestionIndex]
  const totalQuestions = survey.topics.reduce((sum, topic) => sum + topic.questions.length, 0)
  const answeredQuestions = Object.keys(responses).length

  const handleResponseChange = (value: string) => {
    setResponses({
      ...responses,
      [`${currentTopic.id}-${currentQuestion.id}`]: value,
    })
  }

  const handleNext = () => {
    if (currentQuestionIndex < currentTopic.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else if (currentTopicIndex < survey.topics.length - 1) {
      setCurrentTopicIndex(currentTopicIndex + 1)
      setCurrentQuestionIndex(0)
    } else {
      setShowConfetti(true)
      setCompleted(true)
      const surveys = JSON.parse(localStorage.getItem("survey_responses") || "[]")
      surveys.push({
        surveyId: survey.id,
        responses,
        completedAt: new Date().toISOString(),
      })
      localStorage.setItem("survey_responses", JSON.stringify(surveys))
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    } else if (currentTopicIndex > 0) {
      setCurrentTopicIndex(currentTopicIndex - 1)
      setCurrentQuestionIndex(survey.topics[currentTopicIndex - 1].questions.length - 1)
    }
  }

  const progress = ((answeredQuestions / totalQuestions) * 100).toFixed(0)

  if (completed) {
    return (
      <>
        <Confetti />
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-background to-muted">
          <Card className="w-full max-w-2xl p-8 sm:p-12 text-center shadow-2xl">
            <div className="mb-6 flex justify-center">
              <CheckCircle2 className="h-20 w-20 text-green-500 animate-bounce" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">Survey Completed!</h1>
            <p className="text-xl text-muted-foreground mb-2">Thank you for completing the ESG assessment survey.</p>
            <p className="text-lg text-muted-foreground mb-8">
              Your responses have been recorded and will help us understand your ESG commitment.
            </p>
            <div className="bg-blue-50 dark:bg-blue-950 rounded-lg p-6 mb-8">
              <p className="text-blue-900 dark:text-blue-100">
                <strong>
                  {answeredQuestions} of {totalQuestions}
                </strong>{" "}
                questions answered
              </p>
            </div>
            <Button size="lg" onClick={() => (window.location.href = "/")}>
              Return to Home
            </Button>
          </Card>
        </div>
      </>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted p-4 sm:p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2 slide-up">{survey.title}</h1>
          <p className="text-muted-foreground text-lg">{survey.description}</p>
        </div>

        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-muted-foreground">
              Question {answeredQuestions + 1} of {totalQuestions}
            </span>
            <span className="text-sm font-semibold text-accent">{progress}% Complete</span>
          </div>
          <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-accent to-orange-600 h-full transition-all duration-500 ease-out rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900 rounded-full">
            <div className="w-2 h-2 bg-blue-500 rounded-full" />
            <span className="text-sm font-semibold text-blue-900 dark:text-blue-100">{currentTopic?.name}</span>
          </div>
        </div>

        <Card className="mb-8 p-8 shadow-lg border-2 border-transparent hover:border-accent/50 transition-all duration-300 slide-up">
          <h2 className="text-2xl font-bold mb-6">{currentQuestion?.text}</h2>

          <div className="mb-8">
            {currentQuestion?.type === "text" && (
              <Input
                type="text"
                placeholder="Your answer..."
                value={responses[`${currentTopic.id}-${currentQuestion.id}`] || ""}
                onChange={(e) => handleResponseChange(e.target.value)}
                className="text-lg p-4 h-auto border-2 focus:border-accent focus:ring-1 focus:ring-accent"
              />
            )}
            {currentQuestion?.type === "textarea" && (
              <textarea
                placeholder="Your detailed answer..."
                value={responses[`${currentTopic.id}-${currentQuestion.id}`] || ""}
                onChange={(e) => handleResponseChange(e.target.value)}
                className="w-full p-4 border-2 border-border rounded-lg focus:border-accent focus:ring-2 focus:ring-accent/20 text-lg min-h-32 resize-none font-sans"
              />
            )}
            {currentQuestion?.type === "number" && (
              <Input
                type="number"
                placeholder="Enter number..."
                value={responses[`${currentTopic.id}-${currentQuestion.id}`] || ""}
                onChange={(e) => handleResponseChange(e.target.value)}
                className="text-lg p-4 h-auto border-2 focus:border-accent focus:ring-1 focus:ring-accent"
              />
            )}
            {currentQuestion?.type === "file" && (
              <div className="border-2 border-dashed border-accent rounded-lg p-8 text-center cursor-pointer hover:bg-accent/5 transition-colors">
                <Upload className="h-8 w-8 text-accent mx-auto mb-2" />
                <p className="text-sm font-semibold mb-1">Upload document</p>
                <p className="text-xs text-muted-foreground">Drag and drop or click to select</p>
              </div>
            )}
            {currentQuestion?.type === "multiple_choice" && (
              <div className="space-y-3">
                {currentQuestion?.options?.map((option, index) => (
                  <label
                    key={index}
                    className="flex items-center gap-3 p-4 border-2 border-border rounded-lg cursor-pointer hover:bg-accent/5 hover:border-accent transition"
                  >
                    <input
                      type="radio"
                      name={`${currentTopic.id}-${currentQuestion.id}`}
                      value={option}
                      checked={responses[`${currentTopic.id}-${currentQuestion.id}`] === option}
                      onChange={(e) => handleResponseChange(e.target.value)}
                      className="w-5 h-5 text-accent cursor-pointer"
                    />
                    <span className="text-lg text-foreground font-medium">{option}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {currentQuestion?.required && <p className="text-sm text-red-500 font-semibold">* This field is required</p>}
        </Card>

        <div className="flex gap-4 justify-between">
          <Button
            variant="outline"
            size="lg"
            onClick={handlePrevious}
            disabled={currentTopicIndex === 0 && currentQuestionIndex === 0}
            className="gap-2 bg-transparent"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          <Button size="lg" onClick={handleNext} className="gap-2 bg-accent hover:bg-orange-600">
            {answeredQuestions === totalQuestions - 1 ? "Complete Survey" : "Next"}
            <ChevronRight className="h-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
