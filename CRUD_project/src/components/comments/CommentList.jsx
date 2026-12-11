import React from 'react'
import Commet from './Commet'

const CommentList = ({ comments, addReply, upvote, downvote }) => {
  return (
    <section>
      {comments.map((comment) => (
        <div key={comment.id}>
          <Commet comment={comment} addReply={addReply} upvote={upvote} downvote={downvote} />
        </div>
      ))}
    </section>
  )
}

export default CommentList