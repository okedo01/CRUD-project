import React, { useState } from 'react'

const EditForm = (onCancel, onSave, initialContent) => {
    const [content, setContent] = useState(initialContent);

    function handleSubmit(e) {
        e.preventDefault();
        if(content.trim() === "") return;
        onSave(content);
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <textarea value={content} placeholder='Edit content' onChange={setContent(e.target.value)}></textarea>
            <button type='submit'>Save</button>
            <button type='button' onClick={onCancel}>Cancel</button>
        </form>
    </div>
  )
}

export default EditForm