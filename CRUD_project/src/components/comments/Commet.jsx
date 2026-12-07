import React from 'react'
import ReplyList from '../ReplyList'

const Commet = ({ comment }) => {
  return (
    <div className='container'>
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
      <div className="reply-contents">
        {comment.replies.length > 0 && (
          <ReplyList replies={comment.replies} />
        )}
      </div>
    </div>
  )
}

export default Commet