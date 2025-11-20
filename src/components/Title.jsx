import React from 'react'

const Title = ({text1, text2}) => {
  return (
    <div className='title-section'>
        <p className='title-text'>{text1} <span className='title-inline'>{text2}</span></p>
        <p className='title-line'></p>
      
    </div>
  )
}

export default Title
