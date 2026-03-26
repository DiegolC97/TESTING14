import { ProjectsList } from '@/components/ProjectsList'

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Projects</h1>
        <p className="mt-2 text-muted-foreground">
          A showcase of projects and side work.
        </p>
      </div>

      <ProjectsList />
    </div>
  )
}
