import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Card from './components/Card'
import Footer from './components/Footer'

const cards = [
  ['📝', 'Choose Experiment', 'Pick the lab experiment you want to practise.'],
  ['🎤', 'Mock Viva', 'Answer one question at a time.'],
  ['📊', 'Feedback', 'See your score and missing points.'],
]

function Home() {
  return (
    <>
      <Hero
        title="Practise your viva"
        subtitle="Mock lab viva questions with instant feedback."
        buttonText="Start Mock Viva"
        to="/dashboard"
      />
      <section className="mx-auto grid max-w-5xl gap-6 p-6 md:grid-cols-3">
        {cards.map(([image, title, description]) => (
          <Card key={title} image={image} title={title} description={description} />
        ))}
      </section>
    </>
  )
}

function Page({ title, text }) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20 text-center">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-4 text-gray-600">{text}</p>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<Page title="About" text="VivaVerse AI helps students prepare for lab vivas." />} />
            <Route path="/dashboard" element={<Page title="Dashboard" text="View your viva attempts, average score, and weak topics." />} />
            <Route path="/login" element={<Page title="Login" text="Sign in to continue your mock viva practice." />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}