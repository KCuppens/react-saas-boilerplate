import { Link } from 'react-router-dom'

import { ThemeToggle } from '@components/ThemeToggle'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <ThemeToggle />
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-primary-600">About</h1>
        <p className="text-lg mb-8 text-gray-600 dark:text-gray-300">
          A modern React boilerplate with Vite and TypeScript
        </p>
        <nav>
          <Link 
            to="/" 
            className="inline-block bg-primary-500 text-white px-6 py-2 rounded-lg hover:bg-primary-600 transition-colors"
          >
            Home
          </Link>
        </nav>
      </div>
    </div>
  )
}