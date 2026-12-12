import React, { useState } from 'react'

const ReplyForm = ({ addReply, onCancel }) => {
    const [content, setContent] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (content.trim() === "") return;

        addReply(content);
        setContent("");
    }

    return (
        <div className="reply-form-container">
            <form className="reply-form" onSubmit={handleSubmit}>
                <textarea
                    placeholder="Write your reply..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />

                <div className="reply-form-actions">
                    <button type="button" className="cancel-btn" onClick={onCancel}>
                        CANCEL
                    </button>

                    <button type="submit" className="reply-btn">
                        REPLY
                    </button>
                </div>
            </form>
        </div>
    )
}

export default ReplyForm
