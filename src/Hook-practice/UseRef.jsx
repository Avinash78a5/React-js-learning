import React from 'react'
import { useState, useEffect ,useRef } from 'react';

const UseRef = () => {

    // const [count, setCount] = useState(0);
    const countRef = useRef(0);
    // console.log(count);

    const inputRef = useRef();

    const handleDecrement = () =>{
        countRef.current--;
        console.log(countRef.current);
    }

    const handleIncrement = () =>{
        countRef.current++;
        console.log(countRef.current);
    }

    useEffect(() => {
        inputRef.current.focus();
    }   , []);

  return (
    <>
        
        <h1 className="text-3xl font-bold text-center mx-auto my-8">Counter</h1>
        <div className="mx-auto bg-black text-white p-4">
            <h1 className="text-3xl font-bold text-center mx-auto my-8">Value</h1>
            <div className="flex justify-center items-center space-x-4">
                <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded" onClick={handleDecrement}>-</button>
                <span className="text-2xl font-bold">{countRef.current}</span>
                <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded" onClick={handleIncrement}>+</button>
            </div>
        </div>
        <input className="mx-auto mt-4 border-2 border-black" type="text" ref={inputRef}/>
    </>
    
  )
}

export default UseRef