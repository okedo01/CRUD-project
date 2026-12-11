import React, { useState } from 'react'

const ReplyForm = ({addReply, onCancel}) => {
    const [content, setContent] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if (content.trim() === "") {
            return;
        } else {
            addReply(content);
            setContent("")
        }
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <textarea placeholder='Reply to' value={content} onChange={(e) => setContent(e.target.value)}></textarea>
                <button type='submit'>REPLY</button>
                <button type='button' onClick={onCancel}>CANCEL</button>
            </form>
        </div>
    )
}

export default ReplyForm