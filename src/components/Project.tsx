import { ID } from 'jazz-tools'
import { Project, Issue } from '../schema'
import { IssueComponent } from './Issue.tsx'
import { useCoState, createInviteLink, useAccount } from 'jazz-react'

export function ProjectComponent({ projectID }: { projectID: ID<Project> }) {
  const project = useCoState(
    Project,
    projectID,
    { resolve: { issues: { $each: true } } }
  )

  const { me } = useAccount()

  const invite = (role: "reader" | "writer") => {
    const link = createInviteLink(project, role, { valueHint: "project" })
    navigator.clipboard.writeText(link)
  }

  const createAndAddIssue = () => {
    project?.issues.push(Issue.create({
      title: "",
      description: "",
      estimate: 0,
      status: "backlog"
    }, project._owner))
  }

  return project ? (
    <div>
      <h1>{project.name}</h1>
      {me.canAdmin(project) && (
        <>
          <button onClick={() => invite("reader")}>Invite Guest</button>
          <button onClick={() => invite("writer")}>Invite Member</button>
        </>
      )}
      <div className="border-r border-b">
        {project.issues.map((issue) => (
          issue && <IssueComponent key={issue.id} issue={issue} />
        ))}
        <button onClick={createAndAddIssue}>Create Issue</button>
      </div>
    </div>
  ) : (
    <div>Loading project...</div>
  )
}
