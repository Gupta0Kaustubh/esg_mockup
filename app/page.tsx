import Link from "next/link"
import { ArrowRight, BarChart3, Users, Settings, FileCheck } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
              <span className="text-secondary-foreground font-bold text-lg">O</span>
            </div>
            <span className="text-xl font-semibold text-foreground">Oakley</span>
          </div>
          <div className="flex gap-6 items-center">
            <Link href="/admin/dashboard" className="text-foreground hover:text-secondary transition">
              Admin
            </Link>
            <Link href="/survey" className="text-foreground hover:text-secondary transition">
              Survey
            </Link>
            <Link
              href="/results"
              className="bg-secondary text-secondary-foreground px-6 py-2 rounded-lg hover:opacity-90 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Enterprise ESG Assessment Made Simple
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Streamline your Environmental, Social, and Governance reporting with our comprehensive survey platform.
              Create, distribute, and analyze ESG assessments in minutes.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link
                href="/admin/dashboard"
                className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg hover:opacity-90 transition font-medium flex items-center gap-2"
              >
                Admin Dashboard <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/survey"
                className="border-2 border-secondary text-secondary px-8 py-3 rounded-lg hover:bg-primary transition font-medium"
              >
                Take Survey
              </Link>
            </div>
          </div>
          <div className="bg-primary rounded-2xl p-8 flex items-center justify-center h-96">
            <div className="text-center">
              <BarChart3 className="w-24 h-24 text-secondary mx-auto mb-4" />
              <p className="text-muted-foreground">Professional ESG Analytics</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-primary py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">Powerful Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4">
                <Settings className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Easy Configuration</h3>
              <p className="text-muted-foreground">
                Set up surveys with custom requirements and document uploads in seconds.
              </p>
            </div>

            <div className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">User Management</h3>
              <p className="text-muted-foreground">
                Distribute surveys to respondents and track completion status in real-time.
              </p>
            </div>

            <div className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4">
                <FileCheck className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Document Support</h3>
              <p className="text-muted-foreground">
                Collect supporting documents and evidence for compliance verification.
              </p>
            </div>

            <div className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Advanced Analytics</h3>
              <p className="text-muted-foreground">
                Get detailed insights and reports on ESG performance across all topics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white border-t border-border py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6 text-foreground">Ready to transform your ESG reporting?</h2>
          <Link
            href="/admin/dashboard"
            className="inline-block bg-secondary text-secondary-foreground px-8 py-3 rounded-lg hover:opacity-90 transition font-medium"
          >
            Start for Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; 2025 Oakley ESG Platform. Professional ESG Assessment Solutions.</p>
        </div>
      </footer>
    </div>
  )
}
