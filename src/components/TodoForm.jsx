import React, { useState } from 'react'
import { useTodo } from '../context/TodoContext';

function TodoForm() {
    const { addTodo } = useTodo();
    const [content, setContent] = useState("")

    const formSubmit = (e) => {
        e.preventDefault();
        if (content.trim() === "") return;
        addTodo({ content: content.trim() })
        setContent("");
    }
    return (
        <form className="flex" onSubmit={formSubmit}>
            <input
                type="text"
                placeholder="Write Todo..."
                className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />
            <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
                Add
            </button>
        </form>
    );
}

export default TodoForm;


