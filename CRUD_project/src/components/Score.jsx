import React from 'react'

const Score = ({score}) => {
  return (
    <div className='score'>
      <button>+</button>
      <span>{score}</span>
      <button>-</button>
    </div>
  )
}

export default Score