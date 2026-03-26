import Link from 'next/link'
import { WorkHistoryList } from '@/components/WorkHistoryList'
import { ProjectsList } from '@/components/ProjectsList'

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight">
          Welcome to Testing Work History
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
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
              className="text-sm text-primary hover:underline"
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
              className="text-sm text-primary hover:underline"
            >
              View all
            </Link>
          </div>
          <ProjectsList limit={3} />
        </div>
      </div>

      <div className="pt-8 text-center">
        <div className="inline-flex gap-4">
          <Link
            href="/work-history"
            className="rounded-md bg-primary px-6 py-2 text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Manage Work History
          </Link>
          <Link
            href="/projects"
            className="rounded-md bg-secondary px-6 py-2 text-secondary-foreground transition-colors hover:bg-secondary/80"
          >
            View Projects
          </Link>
        </div>
      </div>
    </div>
  )
}
