import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { ordered as cakeOrdered, restocked as cakeRestocked } from './cakeSlice'

const Cakeview = () => {

  const numOfCakes = useSelector((state) => state.cake.numOfCakes);
  const dispatch = useDispatch();
  return (
    <>
        <div className="text-center mx-6 my-6">Cakeview</div>
        <p className="text-center">Number of cakes - {numOfCakes}</p>
        <div className="text-center">
           <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={() => dispatch(cakeOrdered())}>Order cake</button>
           <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded" onClick={() => dispatch(cakeRestocked(1))}>Restock cake</button>
        </div>
    </>
  )
}

export default Cakeview