import React from 'react'
import data from "./Data/data.json"

const App = () => {
  const currentUser = data.currentUser;
  const comments = data.comments;

  return (
    <div>
      <h1>Interactive Comments</h1>
      <p>Current user: {currentUser.username}</p>
      <p>Total comments: {comments.length}</p>
    </div>
  )
}

export default App