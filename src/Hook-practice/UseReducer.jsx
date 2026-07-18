import React from 'react';
import { useReducer } from 'react';

const initialState = 0;

const reducer = (state,action)=> {
  switch(action){
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    case "reset":
      return initialState;
    default:
      return state;
  }
}

const UseReducer = () => {

  const [count,dispatch] = useReducer(reducer,initialState);

  return (
    <>
      <div className="text-center font-bold text-2xl">UseReducer</div>
      <div className="flex justify-center items-center mx-auto mt-5">
          <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={()=>dispatch("increment")}>+</button>
          <button className="bg-red-500 text-white py-2 px-6 rounded mx-2" onClick={()=>dispatch("reset")}>Reset</button>
          <button className="bg-red-500 text-white px-4 py-2 rounded ml-2" onClick={()=>dispatch("decrement")}>-</button>
      </div>
      <p className="text-center mt-4 font-extrabold text-2xl">
        {count}
      </p>
    </>
  )
}

export default UseReducer