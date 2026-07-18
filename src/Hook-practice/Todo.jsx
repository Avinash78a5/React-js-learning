import React from 'react'
import { useState } from 'react';

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue,setInputValue] = useState('');


  return (
    <>
         <div className="text-center font-bold text-2xl">Todo List</div>
            <div className="flex justify-center items-center mx-auto mt-5">
                <input type="text" className="border border-gray-300 rounded px-4 py-2 mr-2" placeholder="Add a todo" value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
                <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => {
                    const newTodo = inputValue.trim();
                    if (newTodo) {
                        setTodos([...todos, newTodo]);
                        document.querySelector('input').value = '';
                    }
                }}>
                    Add
                </button>
            </div>
            {
                todos.length === 0 ? <p className="text-center mt-4 text-gray-500">No todos yet!</p> :
                <ul className="mt-4">
                    {todos.map((todo, index) => (
                        <li key={index} className="flex justify-between items-center bg-gray-100 rounded px-4 py-2 mb-2">
                            {index + 1}. {todo}
                            <button className="bg-red-500 text-white px-2 py-1 rounded" onClick={() => setTodos(todos.filter((_, i) => i !== index))}>
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            }
            

    
    </>
  )
}

export default Todo