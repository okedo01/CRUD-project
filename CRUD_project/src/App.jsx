import React, { useState } from 'react'
import data from "./Data/data.json"
import CommentList from './components/comments/CommentList';
import CommentForm from './components/comments/CommentForm';
import ReplyForm from './components/ReplyForm';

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

  function addReply(content, commentId) {
    const parentComment = comments.find((comment) => (
      comment.id === commentId
    ));
    const newReply = {
      id: Date.now(),
      content: content,
      createdAt: "just now",
      score: 0,
      user: currentUser,
      replyingTo: parentComment.user.username,
      replies: []
    }
    setComments((comments) => comments.map((comment) => {
      if (comment.id === commentId) {
        return {
          ...comment, replies: [...comment.replies, newReply]
        }
      }
      return comment;
    }))
  }

  function upvote(commentId) {
    setComments((comments) => (
      comments.map((comment) => {
        if (comment.id === commentId) {
          return {
            ...comment, score: comment.score + 1
          }
        } else {
          return comment;
        }
      })
    ))
  }

  function downvote(commentId) {
    setComments((comments) => (
      comments.map((comment) => {
        if (comment.id === commentId) {
          return {
            ...comment, score: Math.max(0, comment.score - 1)
          }
        } else {
          return comment;
        }
      })
    ))
  }

  return (
    <main>
      <CommentList comments={comments} addReply={addReply} upvote={upvote} downvote={downvote} />
      <CommentForm currentUser={currentUser} addComment={addComment} />
    </main>
  )
}

export default App