import React from 'react'

const Commet = ({ comment }) => {
  return (
    <article>
      <div className='score'>{comment.score}</div>
      <div className='wrapper'>
        <img src={comment.user.image.png} alt={comment.user.username} />
        <h3>{comment.user.username}</h3>
        <p>{comment.createdAt}</p>
        <p className='content'>{comment.content}</p>
      </div>
    </article>
  )
}

export default Commet