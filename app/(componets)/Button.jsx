import React from 'react'

const Button = ({btn ,className,icon}) => {
  return (
    <button className={`py-4 px-7.5 ${className}`}><span>{btn}</span>{icon&&<span>{icon}</span>}</button>
  )
}

export default Button