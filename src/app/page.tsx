import Link from 'next/link'
import { WorkHistoryList } from '@/components/WorkHistoryList'
import { ProjectsList } from '@/components/ProjectsList'

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Welcome to Testing Work History
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          A modern application built with Next.js, TypeScript, and PostgreSQL to
          manage and showcase work history and projects.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Recent Work History</h2>
            <Link
              href="/work-history"
              className="text-primary hover:underline text-sm"
            >
              View all
            </Link>
          </div>
          <WorkHistoryList limit={3} />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Recent Projects</h2>
            <Link
              href="/projects"
              className="text-primary hover:underline text-sm"
            >
              View all
            </Link>
          </div>
          <ProjectsList limit={3} />
        </div>
      </div>

      <div className="text-center pt-8">
        <div className="inline-flex gap-4">
          <Link
            href="/work-history"
            className="bg-primary text-primary-foreground px-6 py-2 rounded-md hover:bg-primary/90 transition-colors"
          >
            Manage Work History
          </Link>
          <Link
            href="/projects"
            className="bg-secondary text-secondary-foreground px-6 py-2 rounded-md hover:bg-secondary/80 transition-colors"
          >
            View Projects
          </Link>
        </div>
      </div>
    </div>
  )
}