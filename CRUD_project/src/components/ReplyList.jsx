import React from 'react'

const ReplyList = ({ replies }) => {
    return (
        <div className='reply-container'>
            {replies.map((reply) => (
                <div key={reply.id} className='reply'>
                    <div className='score'>
                        <button>+</button>
                        <span>{reply.score}</span>
                        <button>-</button>
                    </div>
                    <div className='comment-body'>
                        <div className='wrapper'>
                            <div className="hero">
                                <img src={reply.user.image.png} alt={reply.user.username} />
                                <h3>{reply.user.username}</h3>
                                <p>{reply.createdAt}</p>
                            </div>
                            <div className='reply'>
                                <img src="/images/icon-reply.svg" alt="icon-reply" />
                                <button>reply</button>
                            </div>
                        </div>
                        <p className='content'>
                            <strong>@{reply.replyingTo}</strong> {reply.content}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ReplyList