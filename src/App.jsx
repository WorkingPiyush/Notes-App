import React, { useState } from 'react'
import Notes from './components/Notes';

function App() {

  const [notes, setNotes] = useState('');
  const [detailedNote, setDetailedNote] = useState('');
  const [data, setData] = useState([]);

  const formHandler = (e) => {
    e.preventDefault();
    const newData = [...data];
    newData.push({ notes, detailedNote })
    setData(newData)
    console.log(data)
    setNotes('')
    setDetailedNote('')
  }
  function deleteNote(idx) {
    const newData = [...data];

    newData.splice(idx, 1);
    setData(newData)
  }

  return (
    <div className='h-screen flex bg-black text-white'>
      <form onSubmit={(e) => { formHandler(e) }} className='flex gap-4 w-1/2 p-10 flex-col items-start'>
        <h1 className='text-4xl mb-2 font-bold'>Add Notes</h1>
        <input type="text"
          placeholder='Enter Note Title'
          className='px-5 w-full font-medium py-2 border-2 outline rounded'
          value={notes}
          onChange={(e) => { setNotes(e.target.value) }}
        />
        <textarea name="detailedNotes"
          id="detailedNotes"
          placeholder='Enter Notes Details'
          className='px-5 w-full font-medium h-32 py-2 border-2 outline rounded'
          value={detailedNote}
          onChange={(e) => { setDetailedNote(e.target.value) }}
        >
        </textarea>
        <div className='w-full flex justify-center h-12 '>
          <button className='bg-white font-medium active:scale-95 cursor-pointer outline-none text-black px-5 py-2 rounded'>Add Note</button>
        </div>
      </form>
      <div className='w-1/2 p-10'>
        <h1 className='text-4xl flex font-bold mb-4'>Recent Notes</h1>
        <div className='flex gap-10 flex-wrap'>
          {data.map((elem, idx) => {
            return <div key={idx} >
              <Notes elem={elem} idx={idx} deleteNote={deleteNote} />
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App
