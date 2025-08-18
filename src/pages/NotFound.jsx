import { Link } from 'react-router-dom'
export default function NotFound(){
  return (
    <div className="min-h-screen grid place-items-center p-6 text-center">
      <div className="space-y-3">
        <div className="text-7xl">🧭</div>
        <h1 className="text-2xl font-bold">Page not found</h1>
        <p className="text-gray-600">The page you’re looking for doesn’t exist.</p>
        <Link to="/" className="btn">Go Home</Link>
      </div>
    </div>
  )
}
