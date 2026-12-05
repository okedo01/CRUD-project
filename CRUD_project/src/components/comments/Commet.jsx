import React from 'react'

const Commet = ({ comment }) => {
  return (
    <article>
      <div className='score'>{comment.score}</div>
      <div className='wrapper'>
        <img src={comment.user.image.png} alt={comment.user.username} />
        <h3>{comment.user.username}</h3>
        <p>{comment.createdAt}</p>
        <button>reply</button>
        <div>
          <p className='content'>{comment.content}</p>
        </div>
      </div>
    </article>
  )
}

export default Commet