import React, { useState } from 'react'
import commentsData from "./Data/data.json"

const App = () => {
  const [comments, setComments] = useState(commentsData);
  console.log(commentsData);
  console.log(Array.isArray(commentsData));


  return (
    <div>
      {comments.map(comment => (
        <div key={comment.id}>
          {comment.content}
        </div>
      ))}
    </div>
  )
}

export default App