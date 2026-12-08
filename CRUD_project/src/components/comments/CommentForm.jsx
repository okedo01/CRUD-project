import React, { useState } from 'react'

const CommentForm = ({ currentUser }) => {
    const [content, setContent] = useState("");
    const handleSubmit = (e) => {
        console.log(e)
    }

    return (
        <div className='comment-form'>
            <form onSubmit={handleSubmit}>
                <img src={currentUser.image.png} alt={currentUser} />
                <textarea placeholder='Add a comment' rows={3} value={content} onChange={(e) => setContent(e.target.value)}></textarea>
                <button type="submit">SEND</button>
            </form>
        </div>
    )
}

export default CommentForm