import React, { useState } from 'react'
import Card from '../components/Card'

const App = () => {

const [userName, setuserName] = useState('')
const [Role, setRole] = useState('')
const [imageUrl, setimageUrl] = useState('')
const [userDesc, setuserDesc] = useState('')
const [allUsers, setAllUsers] = useState([])


  const submitHandler = (e)=>{
    e.preventDefault()
    
 setAllUsers([...allUsers, { userName, Role, userDesc, imageUrl }])
    

    console.log(userName , Role , imageUrl , userDesc) 
    setuserName('');
    setRole('');
    setimageUrl('');
    setuserDesc('');
  }

  const deleteHandler = (idx) => {
    const copyUsers = [...allUsers]

    copyUsers.splice(idx, 1)

    setAllUsers(copyUsers)
  }



  return (
    <div className='h-screen bg-black text-white'>
    <form onSubmit={(e)=>{
      submitHandler(e)
    }}
     className='p-2 flex flex-wrap justify-center'>
      <input
      value = {userName}
      onChange={(e)=>{
       setuserName(e.target.value)
      }}
       className = ' border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%]' type="text" placeholder='Enter your Name' />
      <input
      value={Role}
      onChange={(e)=>{
        setRole(e.target.value)

      }}
       className = ' border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%]' type="text" placeholder='Enter Position' />
        <input 
        value={imageUrl}
        onChange={(e)=>{
          setimageUrl(e.target.value)
        }}
         className = ' border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%]'type="text" placeholder='Image url'/>
      <input
      value={userDesc}
      onChange={(e)=>{
        setuserDesc(e.target.value)
      }}
        className = ' border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%]'type="text" placeholder='Enter Prescription ' />
      
      <button className=' px-5 py-2 bg-emerald-700 rounded m-2 w-[92%] active:scale-95 cursor-pointer'>Create User</button>
    </form>
    <div className='px-4 py-10 gap-4 flex flex-wrap'>
      {allUsers.map(function (elem, idx) {
          return <Card idx={idx} elem={elem} deleteHandler={deleteHandler} />
        })}
    </div>
    </div>
  )
}

export default App