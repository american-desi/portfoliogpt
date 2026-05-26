import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { Brain, TrendingUp, BookOpen, User } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

// Sample data for charts
const progressData = [
  { month: 'Jan', progress: 20 },
  { month: 'Feb', progress: 35 },
  { month: 'Mar', progress: 45 },
  { month: 'Apr', progress: 62 },
  { month: 'May', progress: 78 },
  { month: 'Jun', progress: 85 },
]

const skillsData = [
  { skill: 'Mathematics', mastery: 75, trend: 'up' },
  { skill: 'Science', mastery: 68, trend: 'up' },
  { skill: 'Language Arts', mastery: 82, trend: 'stable' },
  { skill: 'Critical Thinking', mastery: 71, trend: 'up' },
]

// Placeholder pages
const DashboardPage = () => (
  <div className="space-y-8">
    <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-8 rounded-lg border">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back, Sarah</h2>
      <p className="text-gray-600">Your AI-powered learning portfolio is evolving with you.</p>
    </div>

    <div className="grid gap-6 md:grid-cols-2">
      <div className="p-6 bg-white border rounded-lg">
        <h3 className="font-bold text-lg mb-4">Overall Progress</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={progressData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="progress" stroke="#8b5cf6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="p-6 bg-white border rounded-lg space-y-4">
        <h3 className="font-bold text-lg">Key Metrics</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Learning Streak</span>
            <span className="text-2xl font-bold text-orange-500">12 days</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Skills Mastered</span>
            <span className="text-2xl font-bold text-green-500">8/12</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700">AI Recommendations</span>
            <span className="text-2xl font-bold text-blue-500">5 new</span>
          </div>
        </div>
      </div>
    </div>
  </div>
)

const AnalyticsPage = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold">Learning Analytics</h2>
    <p className="text-gray-600">Detailed insights into your learning progress and skill development.</p>

    <div className="space-y-6">
      <div className="p-6 bg-white border rounded-lg">
        <h3 className="font-bold text-lg mb-6">Skill Mastery</h3>
        <div className="space-y-4">
          {skillsData.map((item, i) => (
            <div key={i}>
              <div className="flex justify-between mb-2">
                <span className="font-medium text-gray-700">{item.skill}</span>
                <span className="font-bold text-gray-900">{item.mastery}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full"
                  style={{ width: `${item.mastery}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
)

const CurriculumPage = () => (
  <div className="space-y-6">
    <h2 className="text-3xl font-bold">AI-Generated Curriculum</h2>
    <p className="text-gray-600">Personalized learning paths tailored to your goals and pace.</p>

    <div className="space-y-4">
      {[
        { title: 'Functions & Algebra', progress: 85, status: 'in-progress' },
        { title: 'Geometry Fundamentals', progress: 45, status: 'in-progress' },
        { title: 'Physics Mechanics', progress: 20, status: 'upcoming' },
        { title: 'Essay Writing Mastery', progress: 100, status: 'completed' },
      ].map((course, i) => (
        <div key={i} className="p-4 border rounded-lg hover:shadow-lg transition">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">{course.title}</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              course.status === 'completed' ? 'bg-green-100 text-green-800' :
              course.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {course.status}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all"
              style={{ width: `${course.progress}%` }}
            />
          </div>
          <p className="text-sm text-gray-500 mt-2">{course.progress}% complete</p>
        </div>
      ))}
    </div>
  </div>
)

const ProfilePage = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold">Student Profile</h2>

    <div className="grid gap-6 md:grid-cols-3">
      <div className="p-6 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg border">
        <div className="w-16 h-16 bg-white rounded-full mx-auto mb-4 flex items-center justify-center">
          <User className="w-8 h-8 text-purple-600" />
        </div>
        <h3 className="text-center font-bold text-lg">Sarah Chen</h3>
        <p className="text-center text-gray-600 text-sm">Grade 10 • Honors Track</p>
      </div>

      <div className="p-6 bg-white border rounded-lg">
        <h4 className="font-semibold mb-4 text-gray-900">Learning Style</h4>
        <ul className="space-y-2 text-gray-700 text-sm">
          <li>Visual learner with strong spatial reasoning</li>
          <li>Prefers hands-on projects over lectures</li>
          <li>Peak learning hours: 7-9 PM</li>
        </ul>
      </div>

      <div className="p-6 bg-white border rounded-lg">
        <h4 className="font-semibold mb-4 text-gray-900">Goals</h4>
        <ul className="space-y-2 text-gray-700 text-sm">
          <li>Improve mathematics score to 90+</li>
          <li>Develop leadership skills</li>
          <li>Prepare for AP exams</li>
        </ul>
      </div>
    </div>
  </div>
)

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link to="/" className="flex items-center gap-2">
                <Brain className="w-6 h-6 text-purple-600" />
                <span className="font-bold text-lg">EduSphere AI</span>
              </Link>
              <div className="flex gap-6">
                <Link to="/" className="text-gray-700 hover:text-purple-600 font-medium">Dashboard</Link>
                <Link to="/analytics" className="text-gray-700 hover:text-purple-600 font-medium">Analytics</Link>
                <Link to="/curriculum" className="text-gray-700 hover:text-purple-600 font-medium">Curriculum</Link>
                <Link to="/profile" className="text-gray-700 hover:text-purple-600 font-medium">Profile</Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/curriculum" element={<CurriculumPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200 mt-16 py-8 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600">
            <p>EduSphere AI • Personalized learning powered by artificial intelligence</p>
          </div>
        </footer>
      </div>
    </Router>
  )
}
