import React from 'react'
import Commet from './Commet'

const CommentList = ({
  comments,
  addReply,
  upvote,
  downvote,
  deleteComment,
  deleteReply }) => {
  return (
    <section>
      {comments.map((comment) => (
        <div key={comment.id}>
          <Commet
            comment={comment}
            addReply={addReply}
            upvote={upvote}
            downvote={downvote}
            deleteComment={deleteComment}
            deleteReply={deleteReply} />
        </div>
      ))}
    </section>
  )
}

export default CommentList