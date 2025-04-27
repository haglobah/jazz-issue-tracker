import { Issue } from '../schema'

export function IssueComponent({ issue }: { issue: Issue }) {
  return (
    <div className="grid grid-cols-6 text-sm border-r border-b [&>*]:p-2 [&>*]:border-l [&>*]:border-t">
      <h2>{issue.title}</h2>
      <p className="col-span-3">{issue.description}</p>
      <p>Estimate: {issue.estimate}</p>
      <p>Status: {issue.status}</p>
    </div>
  )
}
