import React, { useState } from 'react'
import data from "./Data/data.json"
import CommentList from './components/comments/CommentList';

const App = () => {
  const [comments, setComments] = useState(data.comments);

  const currentUser = data.currentUser;

  return (
    <main>
      <CommentList comments={comments} />
    </main>
  )
}

export default App