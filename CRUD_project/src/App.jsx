import React, { useEffect, useState } from 'react'
import data from "./Data/data.json"
import CommentList from './components/comments/CommentList';
import CommentForm from './components/comments/CommentForm';
import ReplyForm from './components/ReplyForm';
import ConfirmModal from './components/ConfirmModal';

const App = () => {
  const [comments, setComments] = useState(() => {
    const savedComments = localStorage.getItem("comments");
    if (savedComments) {
      return JSON.parse(savedComments);
    } else {
      return data.comments;
    }
  });

  useEffect(() => {
    localStorage.setItem("comments", JSON.stringify(comments));
  }, [comments])

  const [showModal, setShowModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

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

  function upvote(commentId, replyId = null) {
    setComments((comments) =>
      comments.map((comment) => {
        if (comment.id === commentId && replyId === null) {
          return {
            ...comment,
            score: comment.score + 1
          };
        }
        if (comment.id === commentId) {
          return {
            ...comment,
            replies: comment.replies.map((reply) => {
              if (reply.id === replyId) {
                return {
                  ...reply,
                  score: reply.score + 1
                };
              } else {
                return reply;
              }
            })
          };
        }
        return comment;
      })
    );
  }

  function downvote(commentId, replyId = null) {
    setComments((comments) => (
      comments.map((comment) => {
        if (comment.id === commentId && replyId === null) {
          return {
            ...comment, score: Math.max(0, comment.score - 1)
          }
        }
        if (comment.id === commentId) {
          return {
            ...comment, replies: comment.replies.map((reply) => {
              if (reply.id === replyId) {
                return {
                  ...reply, score: Math.max(0, reply.score - 1)
                }
              } else {
                return reply
              }
            })
          }
        } else {
          return comment
        }
      })
    ))
  }

  function deleteComment(commentId) {
    setComments((comments) => (
      comments.filter((comment) => comment.id !== commentId)
    ))
  }

  function deleteReply(commentId, replyId) {
    setComments((comments) => (
      comments.map((comment) => {
        if (comment.id === commentId) {
          return {
            ...comment, replies: comment.replies.filter((reply) => reply.id !== replyId)
          }
        } else {
          return comment
        }
      })
    ))
  }

  function editComment(commentId, newContent) {
    setComments((comments) => (
      comments.map((comment) => {
        if (comment.id === commentId) {
          return {
            ...comment, content: newContent
          }
        } else {
          return comment
        }
      })
    ))
  }

  function editReply(commentId, replyId, newContent) {
    setComments((comments) => (
      comments.map((comment) => {
        if (comment.id === commentId) {
          return {
            ...comment, replies: comment.replies.map((reply) => {
              if (reply.id === replyId) {
                return {
                  ...reply, content: newContent
                }
              } else {
                return reply
              }
            })
          }
        } else {
          return comment
        }
      })
    ))
  }

  function resetComments() {
    localStorage.removeItem("comments");
    setComments(data.comments);
  }

  function openDeleteModal(target) {
    setDeleteTarget(target);
    setShowModal(true);
  }

  function confirmDelete() {
    if (!deleteTarget) return;

    if (deleteTarget.type === "comment") {
      deleteComment(deleteTarget.commentId);
    }

    if (deleteTarget.type === "reply") {
      deleteReply(deleteTarget.commentId, deleteTarget.replyId);
    }

    setShowModal(false);
    setDeleteTarget(null);
  }

  function cancelDelete() {
    setShowModal(false);
    setDeleteTarget(null);
  }

  return (
    <main>
      {showModal && (
        <ConfirmModal
          message="Are you sure you want to delete this comment? This action cannot be undone."
          onConfirm={confirmDelete}
          onCancel={cancelDelete} />
      )}
      <CommentList
        comments={comments}
        addReply={addReply}
        upvote={upvote}
        downvote={downvote}
        deleteComment={deleteComment}
        deleteReply={deleteReply}
        currentUser={currentUser}
        editComment={editComment}
        editReply={editReply}
        resetComments={resetComments}
        openDeleteModal={openDeleteModal} />
      <CommentForm currentUser={currentUser} addComment={addComment} />
    </main>
  )
}

export default App