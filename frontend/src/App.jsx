import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const features = [
  ['📝', 'Choose Experiment', 'Pick from DBMS, DSA, Python, or Cloud Computing labs before your viva.'],
  ['🤖', 'AI Mock Viva', 'Answer realistic viva questions one by one in a timed practice mode.'],
  ['📊', 'Instant Feedback', 'Get your score, missed keywords, and improvement tips immediately.'],
]

const experiments = [
  { id: 1, title: 'DBMS Normalization & SQL', subject: 'DBMS Lab', difficulty: 'Medium', questions: 5 },
  { id: 2, title: 'Stacks, Queues & Trees', subject: 'Data Structures', difficulty: 'Hard', questions: 5 },
  { id: 3, title: 'NumPy & Pandas Basics', subject: 'Python Lab', difficulty: 'Easy', questions: 4 },
  { id: 4, title: 'Cloud Service Models (IaaS/PaaS/SaaS)', subject: 'Cloud Computing', difficulty: 'Medium', questions: 4 },
]

const vivaQuestions = [
  {
    q: 'What is Normalization in DBMS and why is it used?',
    hint: 'Think about redundancy and anomalies (insert, update, delete).',
  },
  {
    q: 'Explain the difference between PRIMARY KEY and FOREIGN KEY.',
    hint: 'Mention uniqueness, NULL values, and table relationships.',
  },
  {
    q: 'What is the difference between a Stack and a Queue?',
    hint: 'LIFO vs FIFO with one real-world example.',
  },
]

function Home() {
  return (
    <div className="bg-slate-50">
      {/* Upgraded Hero */}
      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <span className="inline-block rounded-full bg-blue-100 px-4 py-1 text-xs font-semibold text-blue-700">
          AI-Powered Lab Viva Prep
        </span>
        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
          Practise Your Viva <span className="text-blue-600">With Confidence</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-gray-600 md:text-lg">
          VivaVerse AI helps students practise lab experiments, answer mock viva questions, and receive instant AI feedback before the real practical exam.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/viva"
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700"
          >
            Start Mock Viva
          </Link>
          <Link
            to="/dashboard"
            className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-blue-600 hover:text-blue-600"
          >
            View Experiments
          </Link>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="mx-auto max-w-5xl px-6 pb-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Everything You Need to Ace Your Viva</h2>
        <p className="mt-2 text-sm text-gray-500">Simple, fast, and smart tools built for college lab exams.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map(([image, title, description]) => (
            <div
              key={title}
              className="rounded-xl border border-gray-100 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="text-3xl">{image}</div>
              <h3 className="mt-4 text-lg font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-sm text-gray-500">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function Dashboard() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome to Your Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">Choose an experiment below and start your mock viva.</p>
        </div>
        <Link
          to="/viva"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          + Quick Viva
        </Link>
      </div>

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-gray-500">Total Experiments</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">04</p>
        </div>
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-gray-500">Mock Vivas Completed</p>
          <p className="mt-1 text-2xl font-bold text-blue-600">08</p>
        </div>
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-gray-500">Average Score</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600">82%</p>
        </div>
      </div>

      {/* Experiments List */}
      <h2 className="mt-10 text-lg font-bold text-gray-900">Available Lab Experiments</h2>
      <div className="mt-4 grid gap-5 md:grid-cols-2">
        {experiments.map((exp) => (
          <div
            key={exp.id}
            className="flex flex-col justify-between rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-blue-600">{exp.subject}</span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                  {exp.difficulty}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-gray-900">{exp.title}</h3>
              <p className="mt-1 text-xs text-gray-500">{exp.questions} AI viva questions included</p>
            </div>
            <Link
              to="/viva"
              className="mt-5 inline-block w-fit rounded-md bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
            >
              Start Viva →
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

function MockViva() {
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState('')

  const current = vivaQuestions[index]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!answer.trim()) return
    const wordCount = answer.trim().split(/\s+/).length
    if (wordCount >= 10) {
      setFeedback('Good answer! Score: 8/10. You explained the core idea well. Try adding one short example to make it 10/10.')
    } else {
      setFeedback('Short answer! Score: 5/10. Tip: ' + current.hint)
    }
  }

  const nextQuestion = () => {
    setIndex((prev) => (prev + 1) % vivaQuestions.length)
    setAnswer('')
    setFeedback('')
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-blue-600">AI Mock Viva Session</span>
          <span className="text-xs text-gray-500">
            Question {index + 1} of {vivaQuestions.length}
          </span>
        </div>

        <h1 className="mt-4 text-xl font-bold text-gray-900">{current.q}</h1>
        <p className="mt-1 text-xs text-gray-500">Hint: {current.hint}</p>

        <form onSubmit={handleSubmit} className="mt-6">
          <textarea
            rows="4"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your viva answer here..."
            className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-blue-600"
          />
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Get AI Feedback
            </button>
            <button
              type="button"
              onClick={nextQuestion}
              className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              Next Question →
            </button>
          </div>
        </form>

        {feedback && (
          <div className="mt-6 rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm text-blue-900">
            <strong>AI Feedback:</strong> {feedback}
          </div>
        )}
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-gray-900">About VivaVerse AI</h1>
      <p className="mt-3 text-gray-600">
        VivaVerse AI is designed to make lab viva preparation more transparent, organised, and stress-free for students.
      </p>
      <h2 className="mt-8 text-xl font-bold text-gray-900">Our Mission</h2>
      <p className="mt-2 text-gray-600">
        Our mission is to build confidence by providing realistic AI-assisted viva practice with clear feedback on every answer.
      </p>
      <h2 className="mt-8 text-xl font-bold text-gray-900">Why Choose Us?</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-600">
        <li>Organised lab experiment practice.</li>
        <li>AI-assisted mock viva questions.</li>
        <li>Clear score and feedback tracking.</li>
        <li>Better preparation for practical exams.</li>
      </ul>
    </section>
  )
}

function Login() {
  return (
    <section className="mx-auto max-w-md px-6 py-16">
      <div className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">Welcome Back</h1>
        <p className="mt-1 text-sm text-gray-500">Login to your VivaVerse AI account.</p>
        <form className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-medium text-gray-700">Email Address</label>
            <input type="email" placeholder="Enter your email" className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-600" />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-700">Password</label>
            <input type="password" placeholder="Enter your password" className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-600" />
          </div>
          <button type="button" className="w-full rounded-md bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">Login</button>
        </form>
        <p className="mt-4 text-center text-xs text-gray-500">
          Don't have an account? <Link to="/signup" className="font-medium text-blue-600">Create Account</Link>
        </p>
      </div>
    </section>
  )
}

function Signup() {
  return (
    <section className="mx-auto max-w-md px-6 py-16">
      <div className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">Create Account</h1>
        <p className="mt-1 text-sm text-gray-500">Join VivaVerse AI today.</p>
        <form className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-medium text-gray-700">Full Name</label>
            <input type="text" placeholder="Enter your full name" className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-600" />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-700">Email Address</label>
            <input type="email" placeholder="Enter your email" className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-600" />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-700">Password</label>
            <input type="password" placeholder="Create a password" className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-600" />
          </div>
          <button type="button" className="w-full rounded-md bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">Create Account</button>
        </form>
        <p className="mt-4 text-center text-xs text-gray-500">
          Already have an account? <Link to="/login" className="font-medium text-blue-600">Login</Link>
        </p>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-slate-50">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/viva" element={<MockViva />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}