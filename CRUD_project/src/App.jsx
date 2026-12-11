import React, { useState } from 'react'
import data from "./Data/data.json"
import CommentList from './components/comments/CommentList';
import CommentForm from './components/comments/CommentForm';

const App = () => {
  const [comments, setComments] = useState(data.comments);

  const currentUser = data.currentUser;

  function addComment(content) {
    const newComment = {
      id: Date.now(),
      content: content,
      createdAt: "just now",
      score: 0,
      user: currentUser,
      replies: []
    }
    setComments((comments) => [
      ...comments, newComment
    ])
  }

  return (
    <main>
      <CommentList comments={comments} />
      <CommentForm currentUser={currentUser} addComment={addComment} />
    </main>
  )
}

export default App