import {useState} from 'react'


const App = () => {
 
  const [title,setTitle] = useState('')
  const [details,setDetails] = useState('')

  const [task, setTask] = useState([])
 

  const submitHandler = (e) =>{
    e.preventDefault();
  

    const copyTask = [...task];
   
    copyTask.push({title,details})
   
    setTask(copyTask)
   
   
    setDetails('')
    setTitle('')
  }

  const deleteNote = (idx)=>{
      const copyTask = [...task];
     
      copyTask.splice(idx,1)
      setTask(copyTask);
  }


  return (
    <div className=' min-h-screen lg:flex 
 bg-black text-white '>
     
      

      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex gap-4 lg:w-1/2 p-10  flex-col items-start'>
           <h1 className='text-4xl font-bold'> Add Notes </h1>
           {/* we need to give first title for this input  */}
           <input 
             className='px-5 w-full py-2 font-medium border-2 outline-none rounded '
             type="text"
             placeholder='Enter notes Heading...'
             value={title}
             onChange={(e)=>{
                setTitle(e.target.value)
             }}
           />

           {/* Details information about the notes */}
          <textarea
            type="text"
            className='px-5 w-full py-2 font-medium h-32 flex items-start flex-row border-2 outline-none rounded '
            placeholder='Write in details...' 
            value={details}
            onChange={(e)=>{
              setDetails(e.target.value)
            }}
            />

            <button className='bg-white  active:bg-gray-400 w-full  text-black px-5 py-2 outline-none '>Add Notes</button>
       
         

         
       </form>
       <div className=' lg:w-1/2 lg:border-l-2 md:bg-full sm:bg-full  p-10 mb-5'>
          <h1 className='text-4xl font-bold'>Recents Notes</h1>
          <div className='flex flex-wrap  items-start gap-5 mt-5 h-full overflow-auto'>
            
            {task.map(function(elem,idx){
               return <div key={idx} className=" flex wrap-break-word justify-between flex-col relative h-52 w-40 overflow-clip  rounded-xl bg-cover py-9 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] ">
               
                 <div className='overflow-hidden'>
                   <h3 className='text-black leading-tight text-xl font-bold '>{elem.title}</h3>
                   <p className=' font-sm   text-gray-900 '>{elem.details}</p>
                 </div>
                 <button onClick={()=>{
                    deleteNote(idx)
                 }} className='text-black  absolute bottom-5  px-10 cursor-pointer  bg-red-400 rounded  font-bold active:scale-95 '>Delete</button>
               </div>
            })}

          </div>
       </div>
    </div>
  )
}

export default App
