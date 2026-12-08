import React from 'react'

const CommentForm = ({ currentUser }) => {
    return (
        <div className='comment-form'>
            <form>
                <img src={currentUser.image.png} alt={currentUser} />
                <textarea placeholder='Add a comment' rows={3}></textarea>
                <button>SEND</button>
            </form>
        </div>
    )
}

export default CommentForm