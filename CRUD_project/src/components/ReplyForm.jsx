import React, { useState } from 'react'

const ReplyForm = () => {
    const [content, setContent] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if (content.trim() === "") {
            setContent("Please! Enter a content");
        } else {
            setContent("")
        }
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <textarea placeholder='Reply to' value={content} onChange={(e) => setContent(e.target.value)}></textarea>
                <button type='submit'>REPLY</button>
                <button type='button' onClick={oncancel}>CANCEL</button>
            </form>
        </div>
    )
}

export default ReplyForm