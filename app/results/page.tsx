"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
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
import { Download, TrendingUp, Users, CheckCircle2 } from "lucide-react"

const MOCK_RESULTS = {
  totalResponses: 32,
  completionRate: 72,
  averageScore: 78,
  topicPerformance: [
    { name: "Environmental", score: 82, responses: 32 },
    { name: "Social", score: 75, responses: 32 },
    { name: "Governance", score: 78, responses: 32 },
    { name: "Strategic", score: 71, responses: 32 },
  ],
  timeline: [
    { date: "Day 1", responses: 3, target: 5 },
    { date: "Day 2", responses: 8, target: 10 },
    { date: "Day 3", responses: 15, target: 15 },
    { date: "Day 4", responses: 24, target: 25 },
    { date: "Today", responses: 32, target: 35 },
  ],
  responseStatus: [
    { name: "Completed", value: 32, color: "#ff4d00" },
    { name: "In Progress", value: 8, color: "#0066cc" },
    { name: "Not Started", value: 5, color: "#e5e7eb" },
  ],
}

export default function ResultsPage() {
  const [surveyResponses, setSurveyResponses] = useState([])
  const [surveys, setSurveys] = useState([])
  const [selectedSurvey, setSelectedSurvey] = useState(null)

  useEffect(() => {
    const responses = JSON.parse(localStorage.getItem("surveyResponses") || "[]")
    const surveys = JSON.parse(localStorage.getItem("surveys") || "[]")
    setSurveyResponses(responses)
    setSurveys(surveys)

    if (surveys.length > 0) {
      setSelectedSurvey(surveys[surveys.length - 1].title)
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-muted">
      {/* Header */}
      <header className="border-b border-border bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">O</span>
            </div>
            <div>
              <span className="text-xl font-bold text-foreground">ESG Results</span>
              <p className="text-xs text-muted-foreground">Analytics & Insights</p>
            </div>
          </Link>
          <button className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-orange-600 transition font-medium text-sm shadow-md">
            <Download className="w-4 h-4" /> Export Report
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Survey Selector */}
        {surveys.length > 0 && (
          <div className="mb-8">
            <label className="block text-sm font-medium text-foreground mb-2">Select Survey</label>
            <select
              value={selectedSurvey || ""}
              onChange={(e) => setSelectedSurvey(e.target.value)}
              className="px-4 py-2 border border-border rounded-lg bg-input text-foreground focus:ring-2 focus:ring-accent"
            >
              {surveys.map((survey) => (
                <option key={survey.createdAt} value={survey.title}>
                  {survey.title}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Title Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">{selectedSurvey || "Survey"} Results</h1>
          <p className="text-muted-foreground">
            Last updated: {new Date().toLocaleDateString()} | Real-time analytics dashboard
          </p>
        </div>

        {/* Executive KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg border border-border p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Total Responses</p>
                <p className="text-4xl font-bold text-foreground mt-2">{MOCK_RESULTS.totalResponses}</p>
              </div>
              <Users className="w-8 h-8 text-accent opacity-20" />
            </div>
            <p className="text-xs text-green-600 font-medium">+15% from previous survey</p>
          </div>

          <div className="bg-white rounded-lg border border-border p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Completion Rate</p>
                <p className="text-4xl font-bold text-accent mt-2">{MOCK_RESULTS.completionRate}%</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-600 opacity-20" />
            </div>
            <p className="text-xs text-green-600 font-medium">On track for target</p>
          </div>

          <div className="bg-white rounded-lg border border-border p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Average ESG Score</p>
                <p className="text-4xl font-bold text-foreground mt-2">{MOCK_RESULTS.averageScore}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-600 opacity-20" />
            </div>
            <p className="text-xs text-green-600 font-medium">+5 pts vs 2024</p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Topic Performance */}
          <div className="bg-white rounded-lg border border-border p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-foreground mb-6">ESG Topic Performance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={MOCK_RESULTS.topicPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px" }}
                  formatter={(value) => [value, "Score"]}
                />
                <Bar dataKey="score" fill="#ff4d00" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Response Distribution */}
          <div className="bg-white rounded-lg border border-border p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-foreground mb-6">Response Status</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={MOCK_RESULTS.responseStatus}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  dataKey="value"
                >
                  {MOCK_RESULTS.responseStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-6 space-y-2">
              {MOCK_RESULTS.responseStatus.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-foreground font-medium">{item.name}</span>
                  </div>
                  <span className="font-bold text-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Response Timeline */}
        <div className="bg-white rounded-lg border border-border p-6 shadow-sm mb-12">
          <h2 className="text-lg font-semibold text-foreground mb-6">Response Timeline</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={MOCK_RESULTS.timeline}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px" }} />
              <Line
                type="monotone"
                dataKey="responses"
                stroke="#ff4d00"
                strokeWidth={3}
                dot={{ fill: "#ff4d00", r: 5 }}
                name="Actual"
              />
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

        {/* Detailed Results Table */}
        <div className="bg-white rounded-lg border border-border p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground mb-6">Response Summary</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Response #</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Submitted</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">ESG Score</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {[...Array(MOCK_RESULTS.totalResponses)].map((_, idx) => (
                  <tr key={idx} className="border-b border-border hover:bg-primary transition">
                    <td className="py-4 px-4 text-foreground font-medium">#{idx + 1}</td>
                    <td className="py-4 px-4 text-muted-foreground">
                      {new Date(Date.now() - Math.random() * 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-4 font-bold text-foreground">{70 + Math.floor(Math.random() * 25)}</td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1 text-green-700 font-medium text-sm">
                        <CheckCircle2 className="w-4 h-4" /> Complete
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
