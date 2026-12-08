import React, { useState } from 'react'
import data from "./Data/data.json"
import CommentList from './components/comments/CommentList';
import CommentForm from './components/comments/CommentForm';

const App = () => {
  const [comments, setComments] = useState(data.comments);

  const currentUser = data.currentUser;

  return (
    <main>
      <CommentList comments={comments} />
      <CommentForm currentUser={currentUser} />
    </main>
  )
}

export default App