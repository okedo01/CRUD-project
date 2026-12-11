import React from 'react'
import Commet from './Commet'

const CommentList = ({comments, addReply}) => {
  return (
    <section>
        {comments.map((comment) => (
            <div key={comment.id}>
              <Commet comment={comment} addReply={addReply} />
            </div>
        ))}
    </section>
  )
}

export default CommentList