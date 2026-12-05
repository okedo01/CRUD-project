import React from 'react'

const CommentList = ({comments}) => {
  return (
    <section>
        {comments.map((comment) => (
            <div key={comment.id}>
                <h3>{comment.user.username}</h3>
                <p>{comment.contents}</p>
                <p>{comment.score}</p>
                <p>{comment.createdAt}</p>
            </div>
        ))}
    </section>
  )
}

export default CommentList