import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 bg-white px-6 py-4">
      <Link to="/" className="text-xl font-bold text-gray-900">
        VivaVerse AI
      </Link>
      <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm font-medium text-gray-700">
        <Link to="/" className="hover:text-gray-900">Home</Link>
        <Link to="/about" className="hover:text-gray-900">About</Link>
        <Link to="/dashboard" className="hover:text-gray-900">Dashboard</Link>
        <Link to="/login" className="hover:text-gray-900">Login</Link>
        <span aria-label="Profile">👤</span>
      </div>
    </nav>
  )
}