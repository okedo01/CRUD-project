import { useState } from 'react'
import ReplyList from '../ReplyList'
import Score from '../Score'
import ReplyForm from '../ReplyForm';
import EditForm from '../EditForm';

const Commet = ({
  comment,
  addReply,
  upvote,
  downvote,
  deleteComment,
  deleteReply,
  currentUser,
  editComment,
  editReply,
  openDeleteModal }) => {

  const [showReplyForm, setShowReplyForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  function handleAddReply(content) {
    setShowReplyForm(false);
    addReply(content, comment.id);
  }

  function handleSave(content) {
    editComment(comment.id, content);
    setIsEditing(false);
  }

  return (
    <div className='container'>
      <article>
        <Score score={comment.score} upvote={() => upvote(comment.id)} downvote={() => downvote(comment.id)} />
        <div className='comment-body'>
          <div className='wrapper'>
            <div className="hero">
              <img src={comment.user.image.png} alt={comment.user.username} />
              <h3>{comment.user.username}</h3>
              <p>{comment.createdAt}</p>
            </div>
            <div className='reply'>
              {comment.user.username === currentUser.username && (

                <div className="comment-actions">
                  <button
                    className="delete-btn"
                    onClick={() => openDeleteModal({
                      type: "comment",
                      commentId: comment.id
                    })}
                  >
                    <img src="/images/icon-delete.svg" alt="" />
                    DELETE
                  </button>

                  <button
                    className="edit-btn"
                    onClick={() => setIsEditing(true)}
                  >
                    <img src="/images/icon-edit.svg" alt="" />
                    EDIT
                  </button>
                </div>
              )}
              <img src="/images/icon-reply.svg" alt="icon-reply" />
              <button className='reply-btn' onClick={() => setShowReplyForm(!showReplyForm)}>
                {showReplyForm ? "cancel" : "reply"}
              </button>
            </div>
          </div>
          {isEditing ? (
            <EditForm
              initialContent={comment.content}
              onSave={handleSave}
              onCancel={() => setIsEditing(false)} />
          ) : (
            <p className="content">{comment.content}</p>
          )}
        </div>
      </article>
      {showReplyForm && (
        <ReplyForm addReply={handleAddReply} onCancel={() => setShowReplyForm(false)} />
      )}
      <div className="reply-contents">
        {comment.replies.length > 0 && (
          <ReplyList
            replies={comment.replies}
            commentId={comment.id}
            upvote={upvote}
            downvote={downvote}
            currentUser={currentUser}
            addReply={addReply}
            deleteReply={deleteReply}
            editReply={editReply}
            openDeleteModal={openDeleteModal} />
        )}
      </div>
    </div>
  )
}

export default Commet