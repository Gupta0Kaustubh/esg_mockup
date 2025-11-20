"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Plus, Edit2, Trash2, Eye, Users, TrendingUp, CheckCircle2, Clock } from "lucide-react"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const MOCK_SURVEY_DATA = [
  {
    id: "survey-1",
    title: "2025 ESG Compliance Assessment",
    description: "Comprehensive ESG and sustainability evaluation",
    status: "Active",
    dueDate: "2025-02-28",
    createdAt: "2025-01-15",
    topics: [
      { id: "env", name: "Environmental" },
      { id: "social", name: "Social" },
      { id: "gov", name: "Governance" },
      { id: "strat", name: "Strategic" },
    ],
    totalQuestions: 24,
    assignedUsers: 45,
    completedUsers: 32,
    averageScore: 78,
  },
]

const MOCK_ANALYTICS = {
  totalActiveSurveys: 3,
  totalResponses: 128,
  completionRate: 72,
  averageScore: 76,
  respondentsByRegion: [
    { name: "North America", value: 45 },
    { name: "Europe", value: 38 },
    { name: "Asia Pacific", value: 28 },
    { name: "Other", value: 17 },
  ],
  responseTimeline: [
    { date: "Week 1", responses: 15, target: 20 },
    { date: "Week 2", responses: 28, target: 40 },
    { date: "Week 3", responses: 52, target: 60 },
    { date: "Week 4", responses: 78, target: 80 },
    { date: "Week 5", responses: 128, target: 100 },
  ],
  topicPerformance: [
    { name: "Environmental", score: 82 },
    { name: "Social", score: 75 },
    { name: "Governance", score: 78 },
    { name: "Strategic", score: 71 },
  ],
}

export default function AdminDashboard() {
  const [surveys, setSurveys] = useState<any[]>([])
  const [displaySurveys, setDisplaySurveys] = useState(MOCK_SURVEY_DATA)
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    const loadedSurveys = JSON.parse(localStorage.getItem("surveys") || "[]")
    setSurveys(loadedSurveys)
  }, [])

  const handleDeleteSurvey = (id: string) => {
    const updated = displaySurveys.filter((s) => s.id !== id)
    setDisplaySurveys(updated)
  }

  const colors = ["#ff4d00", "#0066cc", "#10b981", "#f59e0b"]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-muted">
      {/* Header */}
      <header className="border-b border-border bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center mb-4">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">O</span>
              </div>
              <div>
                <span className="text-xl font-bold text-foreground">Oakley Executive Dashboard</span>
                <p className="text-xs text-muted-foreground">ESG Performance Analytics</p>
              </div>
            </Link>
            <div className="flex gap-3">
              <button className="px-4 py-2 rounded-lg border border-border hover:bg-primary transition text-foreground text-sm font-medium">
                Settings
              </button>
              <Link
                href="/admin/create-survey"
                className="px-4 py-2 rounded-lg bg-accent text-white hover:bg-orange-600 transition font-medium text-sm flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> Create Survey
              </Link>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-1 border-b border-border -mb-4">
            {["overview", "surveys", "analytics"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 text-sm font-medium transition capitalize border-b-2 ${
                  activeTab === tab
                    ? "border-accent text-accent"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeTab === "overview" && (
          <>
            {/* Executive KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="bg-white rounded-lg border border-border p-6 shadow-sm hover:shadow-md transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-muted-foreground text-sm font-medium">Active Surveys</p>
                    <p className="text-4xl font-bold text-foreground mt-2">{MOCK_ANALYTICS.totalActiveSurveys}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <p className="text-xs text-green-600 font-medium">+2 from last month</p>
              </div>

              <div className="bg-white rounded-lg border border-border p-6 shadow-sm hover:shadow-md transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-muted-foreground text-sm font-medium">Total Responses</p>
                    <p className="text-4xl font-bold text-foreground mt-2">{MOCK_ANALYTICS.totalResponses}</p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <p className="text-xs text-green-600 font-medium">+34% vs last survey</p>
              </div>

              <div className="bg-white rounded-lg border border-border p-6 shadow-sm hover:shadow-md transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-muted-foreground text-sm font-medium">Completion Rate</p>
                    <p className="text-4xl font-bold text-accent mt-2">{MOCK_ANALYTICS.completionRate}%</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <p className="text-xs text-green-600 font-medium">On track for Q1</p>
              </div>

              <div className="bg-white rounded-lg border border-border p-6 shadow-sm hover:shadow-md transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-muted-foreground text-sm font-medium">Avg ESG Score</p>
                    <p className="text-4xl font-bold text-foreground mt-2">{MOCK_ANALYTICS.averageScore}</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
                <p className="text-xs text-green-600 font-medium">+8 pts from 2024</p>
              </div>
            </div>

            {/* Analytics Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
              {/* Response Timeline */}
              <div className="bg-white rounded-lg border border-border p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-6">Response Timeline</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={MOCK_ANALYTICS.responseTimeline}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px" }}
                      formatter={(value) => [value, ""]}
                    />
                    <Line type="monotone" dataKey="responses" stroke="#ff4d00" strokeWidth={3} name="Actual" />
                    <Line
                      type="monotone"
                      dataKey="target"
                      stroke="#d1d5db"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Target"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Respondents by Region */}
              <div className="bg-white rounded-lg border border-border p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-6">Respondents by Region</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={MOCK_ANALYTICS.respondentsByRegion}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {MOCK_ANALYTICS.respondentsByRegion.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Topic Performance */}
              <div className="bg-white rounded-lg border border-border p-6 shadow-sm lg:col-span-2">
                <h3 className="text-lg font-semibold text-foreground mb-6">ESG Topic Performance</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={MOCK_ANALYTICS.topicPerformance}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px" }}
                    />
                    <Bar dataKey="score" fill="#ff4d00" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}

        {activeTab === "surveys" && (
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground">Survey Management</h2>
              <p className="text-muted-foreground mt-2">Create, manage, and track ESG surveys</p>
            </div>

            <div className="space-y-4">
              {displaySurveys.map((survey) => (
                <div
                  key={survey.id}
                  className="bg-white rounded-lg border border-border p-6 hover:shadow-md transition"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">{survey.title}</h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            survey.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {survey.status}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm">{survey.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <Link href="/results" className="p-2 hover:bg-primary rounded-lg transition" title="View Results">
                        <Eye className="w-5 h-5 text-accent" />
                      </Link>
                      <button className="p-2 hover:bg-primary rounded-lg transition" title="Edit">
                        <Edit2 className="w-5 h-5 text-blue-600" />
                      </button>
                      <button
                        onClick={() => handleDeleteSurvey(survey.id)}
                        className="p-2 hover:bg-primary rounded-lg transition"
                        title="Delete"
                      >
                        <Trash2 className="w-5 h-5 text-red-600" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6 pt-6 border-t border-border">
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Topics</p>
                      <p className="text-xl font-bold text-foreground">{survey.topics.length}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Questions</p>
                      <p className="text-xl font-bold text-foreground">{survey.totalQuestions}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Assigned</p>
                      <p className="text-xl font-bold text-foreground">{survey.assignedUsers}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Completed</p>
                      <p className="text-xl font-bold text-accent">{survey.completedUsers}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Avg Score</p>
                      <p className="text-xl font-bold text-foreground">{survey.averageScore}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "analytics" && (
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground">Advanced Analytics</h2>
              <p className="text-muted-foreground mt-2">Deep dive into ESG metrics and performance indicators</p>
            </div>

            <div className="bg-white rounded-lg border border-border p-8 text-center">
              <TrendingUp className="w-16 h-16 text-accent mx-auto mb-4 opacity-30" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Detailed Analytics</h3>
              <p className="text-muted-foreground">
                Advanced filters, custom reports, and predictive analysis coming soon
              </p>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
