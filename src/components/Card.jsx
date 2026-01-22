import React from 'react'

const Card = ({probs}) => {
  // console.log(probs.image)
  return (
    <div className='flex flex-col items-center border rounded-lg p-4 gap-2'>
      <h1 className='font-bold text-xl'>{probs.firstName + " " +probs.lastName }</h1>
      <img src={probs.image} alt="image not loaded" className='object-contain rounded border-2 h-10 w-10' />
      <div className='flex gap-2 items-center'>
        <h1>age : {probs.age || 30}</h1>
        <h1> weight :{parseInt(probs.weight) || 20}</h1>
      </div>
      
    </div>
  )
}

export default Card