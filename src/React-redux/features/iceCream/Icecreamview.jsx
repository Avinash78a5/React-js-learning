import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import{ordered as iceCreamOrdered, restocked as iceCreamRestocked} from './iceCreamSlice'

const Icecreamview = () => {

  const numOfIcecreams = useSelector((state) => state.iceCream.numOfIceCreams);
  const dispatch = useDispatch();
  return (
    <>
        <div className="text-center mx-6 my-6">Icecreamview</div>
        <p className="text-center">Number of ice creams - {numOfIcecreams}</p>
        <div className="text-center">
           <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={() => dispatch(iceCreamOrdered())}>Order ice cream</button>
           <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded" onClick={() => dispatch(iceCreamRestocked(1))}>Restock ice cream</button>
        </div>
    </>
  )
}

export default Icecreamview