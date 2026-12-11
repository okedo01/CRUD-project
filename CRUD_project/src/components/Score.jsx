import React from 'react'

const Score = ({score, upvote, downvote}) => {
  return (
    <div className='score'>
      <button onClick={upvote}>+</button>
      <span>{score}</span>
      <button onClick={downvote}>-</button>
    </div>
  )
}

export default Score