import React from 'react'

function Notes({ elem, idx, deleteNote }) {
    return (
        <div>
            <div className='h-40 w-44 wrap-normal text-center rounded-2xl bg-white text-black relative'>
                <h1 className='font-bold text-xl text-center'>Note No: {idx + 1}</h1>
                <h4 className='font-semibold text-base text-center italic underline'>{elem.notes}</h4>
                <span className='text-lg px-2 text-center text-gray-500'>{elem.detailedNote}</span>
                <button onClick={() => { deleteNote(idx) }} className='bg-red-600 h-10 w-10 rounded-full text-center absolute -bottom-3 -right-2 active:scale-95 cursor-pointer '>X</button>
            </div>
        </div>
    )
}

export default Notes
