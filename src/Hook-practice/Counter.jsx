import React from 'react'
import { useCounter } from './useCounter'

const Counter = () => {

  const {count,increment,decrement,reset} = useCounter(5);
  return (
    <>
      <h1 className="text-center text-2xl">{count}</h1>
        <div className="text-center text-2xl">Counter</div>
        <div className="flex justify-center">
            <button onClick={increment} className="text-center text-2xl">+</button>
            <button onClick={decrement} className="text-center text-2xl">-</button>
            <button onClick={reset} className="text-center text-2xl">Reset</button>
        </div>
        
    </>

  )
}

export default Counter