import React from 'react'

const Button = ({name}) => {
  return (
    <div className='px-5 py-2 m-2 w-20 rounded-lg bg-green-200'>
      <button>{name}</button>
    </div>
  )
}

export default Button
