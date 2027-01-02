import { Link } from 'react-router-dom'

export default function Hero() {
  return (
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
  )
}
