import { WorkHistoryList } from '@/components/WorkHistoryList'

export default function WorkHistoryPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Work History</h1>
        <p className="mt-2 text-muted-foreground">
          A comprehensive list of professional work experience.
        </p>
      </div>

      <WorkHistoryList />
    </div>
  )
}
