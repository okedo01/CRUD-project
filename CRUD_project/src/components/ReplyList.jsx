import React from 'react'
import Score from './Score'

const ReplyList = ({
    replies,
    commentId,
    upvote,
    downvote,
    currentUser,
    addReply,
    deleteReply }) => {
    return (
        <div className='reply-container'>
            {replies.map((reply) => (
                <div key={reply.id} className="reply-item">
                    <Score
                        score={reply.score}
                        upvote={() => upvote(commentId, reply.id)}
                        downvote={() => downvote(commentId, reply.id)} />
                    <div className='comment-body'>
                        <div className='wrapper'>
                            <div className="hero">
                                <img src={reply.user.image.png} alt={reply.user.username} />
                                <h3>{reply.user.username}</h3>
                                <p>{reply.createdAt}</p>
                            </div>
                            <div className="reply-action">
                                {reply.user.username === currentUser.username && (
                                    <button onClick={() => deleteReply(commentId, reply.id)}>DELETE</button>
                                )}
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