import { useState } from 'react'
import { Issue } from './schema'
import { IssueComponent } from './components/Issue.tsx'
import { useCoState } from 'jazz-react'
import { ID, Group } from 'jazz-tools'

function App() {
  const [issueID, setIssueID] = useState<ID<Issue> | undefined >(
    (window.location.search?.replace("?issue=", "") || undefined) as ID<Issue> | undefined
  )

  const issue = useCoState(Issue, issueID)

  const createIssue = () => {
    const group = Group.create()
    group.addMember("everyone", "writer")

    const newIssue = Issue.create(
      {
        title: "Buy terrarium",
        description: "Make sure it's big enough",
        estimate: 5,
        status: "backlog"
      },
      { owner: group }
    )
    setIssueID(newIssue.id)
    window.history.pushState({}, "", `?issue=${newIssue.id}`)
  }

  if (issue) {
    return <IssueComponent issue={issue} />
  } else {
    return <button onClick={createIssue}>Create Issue</button>
  }
}

export default App
