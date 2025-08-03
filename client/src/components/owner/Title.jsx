import React from 'react'

const Title = ({title, subTitle}) => {
  return (
    <>
      <h1 className="text-3xl font-medium">{title}</h1>
      <p className="text-gray-600/90 text:sm md:text-base mt-2 max-w-156">{subTitle}</p>
    </>
  )
}

export default Title
