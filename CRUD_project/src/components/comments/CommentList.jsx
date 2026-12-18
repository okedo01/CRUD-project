import Commet from './Commet'

const CommentList = ({
  comments,
  addReply,
  upvote,
  downvote,
  deleteComment,
  deleteReply,
  currentUser,
  editComment,
  editReply,
  resetComments,
  openDeleteModal }) => {
  return (
    <section>
      <button onClick={resetComments}>Reset</button>
      {comments.map((comment) => (
        <div key={comment.id}>
          <Commet
            comment={comment}
            addReply={addReply}
            upvote={upvote}
            downvote={downvote}
            deleteComment={deleteComment}
            deleteReply={deleteReply}
            currentUser={currentUser}
            editComment={editComment}
            editReply={editReply}
            openDeleteModal={openDeleteModal} />
        </div>
      ))}
    </section>
  )
}

export default CommentList