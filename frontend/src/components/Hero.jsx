import { Link } from 'react-router-dom'

export default function Hero({ title, subtitle, buttonText, to }) {
  return (
    <section className="mx-auto my-8 max-w-5xl rounded-lg bg-gray-200 px-6 py-16 text-center">
      <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">{title}</h1>
      <p className="mt-3 text-gray-600">{subtitle}</p>
      <Link
        to={to}
        className="mt-6 inline-block rounded bg-gray-700 px-6 py-3 text-sm font-medium text-white hover:bg-gray-800"
      >
        {buttonText}
      </Link>
    </section>
  )
}