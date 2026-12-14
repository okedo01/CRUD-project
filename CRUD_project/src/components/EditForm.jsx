import React, { useState } from 'react'

const EditForm = () => {
    const [content, setContent] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if(content.trim() === "") return;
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