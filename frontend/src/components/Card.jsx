export default function Card({ image, title, description }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-gray-100 p-6 text-center">
      <div className="text-3xl">{image}</div>
      <h3 className="mt-3 text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
    </div>
  )
}