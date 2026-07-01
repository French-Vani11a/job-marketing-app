import { Home as HomeIcon, SearchX } from 'lucide-react'
import Button from '../components/Button'

export default function NotFound() {
  return (
    <div className="section flex flex-col items-center py-28 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-royal-light">
        <SearchX size={28} className="text-royal" />
      </div>
      <h1 className="mt-6 text-3xl font-bold text-gray-900">Page Not Found</h1>
      <p className="mt-3 max-w-md text-gray-500">
        Sorry, the page you are looking for doesn&apos;t exist or may have been moved.
      </p>
      <div className="mt-8">
        <Button to="/" variant="primary" icon={<HomeIcon size={16} />}>
          Back to Home
        </Button>
      </div>
    </div>
  )
}
