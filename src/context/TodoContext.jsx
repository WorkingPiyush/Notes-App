import { createContext, useContext, useEffect, useState } from 'react';

const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
    const [todo, setTodo] = useState(JSON.parse(localStorage.getItem("todos")) || []);

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todo))
    }, [todo])

    const addTodo = (todo) => {
        setTodo((prev) => [...prev, { id: Date.now(), content: todo.content, completed: false }]);
    };
    const updateTodo = (id, todo) => {
        setTodo((prev) => prev.map((t) => t.id === id ? todo : t));
    };
    const deleteTodo = (id) => {
        setTodo((prev) => prev.filter((t) => t.id !== id));
    };
    const toggleTodo = (id) => {
        setTodo((prev) => prev.map((t) => t.id === id ? { ...t, completed: !t.completed } : t));
    };
    return (
        <TodoContext.Provider value={{ todo, addTodo, updateTodo, deleteTodo, toggleTodo }}>
            {children}
        </TodoContext.Provider>
    )
}



export const useTodo = () => {
    return useContext(TodoContext);
}
