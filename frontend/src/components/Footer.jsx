import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-auto bg-gray-900 px-6 py-5 text-center text-sm text-white">
      <div className="flex justify-center gap-4">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>
      <div className="mt-2 flex justify-center gap-4 text-gray-400">
        <a href="https://github.com/samikshasaklani/vivaverse-AI">🐙 GitHub</a>
        <a href="#">💼 LinkedIn</a>
      </div>
      <p className="mt-2">© 2027 VivaVerse AI</p>
    </footer>
  )
}
