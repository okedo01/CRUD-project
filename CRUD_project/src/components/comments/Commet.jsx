import React from 'react'

const Commet = ({ comment }) => {
  return (
    <article>
      <div className='score'>
        <button>+</button>
        <span>{comment.score}</span>
        <button>-</button>
      </div>
      <div className='comment-body'>
        <div className='wrapper'>
          <div className="hero">
            <img src={comment.user.image.png} alt={comment.user.username} />
            <h3>{comment.user.username}</h3>
            <p>{comment.createdAt}</p>
          </div>
          <div className='reply'>
            <img src="/images/icon-reply.svg" alt="icon-reply" />
            <button>reply</button>
          </div>
        </div>
        <p className='content'>{comment.content}</p>
      </div>
    </article>
  )
}

export default Commet