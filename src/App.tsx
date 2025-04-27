import { useState } from 'react'
import { Issue } from './schema'
import { IssueComponent } from './components/Issue.tsx'

function App() {
  const [issue, setIssue] = useState<Issue>()

  const createIssue = () => {
    const newIssue = Issue.create(
      {
        title: "Buy terrarium",
        description: "Make sure it's big enough",
        estimate: 5,
        status: "backlog"
      }
    )
    setIssue(newIssue)
  }

  if (issue) {
    return <IssueComponent issue={issue} />
  } else {
    return <button onClick={createIssue}>Create Issue</button>
  }
}

export default App
