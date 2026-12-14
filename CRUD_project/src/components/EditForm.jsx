import { useState } from "react";

const EditForm = ({ onCancel, onSave, initialContent }) => {
    
    const [content, setContent] = useState(initialContent);

    function handleSubmit(e) {
        e.preventDefault();
        if (content.trim() === "") return;
        onSave(content);
    }

    return (
        <div className="edit-form-container">
            <form className="edit-form" onSubmit={handleSubmit}>
                <textarea
                    className="edit-textarea"
                    value={content}
                    placeholder="Edit content"
                    onChange={(e) => setContent(e.target.value)}
                />

                <div className="edit-actions">
                    <button className="save-btn" type="submit">
                        SAVE
                    </button>

                    <button
                        className="cancel-btn"
                        type="button"
                        onClick={onCancel}
                    >
                        CANCEL
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditForm;