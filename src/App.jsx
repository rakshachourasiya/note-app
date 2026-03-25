import React, { useState } from 'react'



const App = () => {
  const [title, settitle] = useState('')
  const [detail, setdetail] = useState('')
  const [task, setTask] = useState([])

  const submitHandler=(e)=>{
    e.preventDefault()

    const CopyTask=[...task];
    CopyTask.push({title,detail})
    setTask(CopyTask)

    settitle('')
    setdetail('')
  }
  const deleteNode=(idx)=>{
    const CopyTask=[...task];
    CopyTask.splice(idx,1)
    setTask(CopyTask)
  }

  return (
    <div className='h-screen bg-black lg:flex text-white'>
      <form onSubmit={(e)=>{
        submitHandler(e);
      }} className='flex  lg:w-1/2 items-start  flex-col gap-4 p-10'>

          <h1 className='text-4xl font-bold'>Add Notes</h1>

          <input className='px-5 font-medium w-full py-2 border-2 rounded' type="text" placeholder='Enter Notes Heading' 
          value={title}
          onChange={(e)=>{
            settitle(e.target.value)
          }}
          />

          <textarea className='px-5 w-full font-medium h-25 py-2 items-start flex-row outline-none border-2 rounded' placeholder='Enter Details' type="text"
          value={detail}
          onChange={(e)=>{
            setdetail(e.target.value)
          }}
          />

        <button className='bg-white w-full font-medium active:bg-gray-200 text-black px-5 py-2 rounded'> Add Notes</button>

      </form>
      <div className='lg:w-1/2 lg:border-l-2 p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap gap-5 items-start justify-start mt-5 h-[90%] overflow-auto '>
          {task.map(function(elem,idx){
            return <div key={idx} className='h-52 relative w-45 pb-4 flex justify-between flex-col items-start rounded-xl text-black pt-9 px-4 bg-cover bg-[url(https://static.vecteezy.com/system/resources/previews/011/421/116/non_2x/horisontal-open-spiral-notepad-png.png)]'>
            
              <div>
                <h3 className='leading-tight text-lg font-semibold'>{elem.title}</h3>
                <p className='mt-4 leading-tight font-medium text-xs text-gray-600'>{elem.detail}</p>
              </div>
              <button onClick={()=>{
                deleteNode( idx)
              }} className='w-[130px] py-1 cursor-pointer active:scale-95 bg-red-500 text-xs rounded font-bold text-white'>Delete</button>
            </div>
          })}
          
        </div>
      </div>
    </div>
  )
}

export default App