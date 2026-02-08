import React from 'react'

const Card = (props) => {
  return (
    <div className='w-[23vw]  rounded-xl p-5 text-center flex flex-col items-center bg-white text-black'>
        <img className='h-20 w-20 rounded-full' src={props.elem.imageUrl}  />
        <h1 className='text-2xl mt-2 font-bold' >{props.elem.userName}</h1>
        <h5 className='text-base text-blue-500 font-semibold my-3' >{props.elem.Role}</h5>
        <p className='text-sm font-medium leading-tight' >{props.elem.userDesc} </p>
        <button

         onClick={() => {
                props.deleteHandler(props.idx)
            }}
        className='px-4 py-2 rounded bg-red-600 text-white font-semibold mt-3'>Remove</button>

    </div>
  )
}

export default Card