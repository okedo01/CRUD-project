import { useState } from 'react';
import EditForm from './EditForm';
import Score from './Score'

const ReplyList = ({
    replies,
    commentId,
    upvote,
    downvote,
    currentUser,
    addReply,
    deleteReply,
    editReply,
    openDeleteModal }) => {

    const [editingReplyId, setEditingReplyId] = useState(null);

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
                                    <div className="reply-owner-actions">
                                        <button
                                            className="delete-btn"
                                            onClick={() => openDeleteModal({
                                                type: "reply",
                                                commentId: commentId,
                                                replyId: reply.id
                                            })}
                                        >
                                            DELETE
                                        </button>

                                        <button
                                            className="edit-btn"
                                            onClick={() => setEditingReplyId(reply.id)}
                                        >
                                            EDIT
                                        </button>
                                    </div>
                                )}

                                {/* <div className="reply-button">
                                    <img src="/images/icon-reply.svg" alt="" />
                                    <button>reply</button>
                                </div> */}
                            </div>
                        </div>
                        <div>
                            {editingReplyId === reply.id ? (
                                <EditForm
                                    initialContent={reply.content}
                                    onSave={(newContent) => {
                                        editReply(commentId, reply.id, newContent);
                                        setEditingReplyId(null);
                                    }}
                                    onCancel={() => setEditingReplyId(null)}
                                />
                            ) : (
                                <p className='content'>
                                    <strong>@{reply.replyingTo}</strong> {reply.content}
                                </p>
                            )}
                        </div>
                    </div>
                </div >
            ))}
        </div >
    )
}

export default ReplyList

