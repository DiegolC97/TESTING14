import { WorkHistoryList } from '@/components/WorkHistoryList'

export default function WorkHistoryPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Work History</h1>
        <p className="text-muted-foreground mt-2">
          A comprehensive list of professional work experience.
        </p>
      </div>

      <WorkHistoryList />
    </div>
  )
}