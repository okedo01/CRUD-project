import React from 'react'
import Commet from './Commet'

const CommentList = ({comments}) => {
  return (
    <section>
        {comments.map((comment) => (
            <div key={comment.id}>
              <Commet comment={comment} />
            </div>
        ))}
    </section>
  )
}

export default CommentList