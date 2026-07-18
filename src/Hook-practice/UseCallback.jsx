import React from 'react'
import List from './List'
import { useState, useEffect ,useCallback } from 'react'

const UseCallback = () => {

    const [number, setNumber] = useState(0);

    const [dark,setDark] = useState(false);

    const themeStyle = {
        backgroundColor : dark ? 'black' : 'white',
        color : dark ? 'white' : 'black',
    }

    const getItems = useCallback(() => {
        return [number,number + 1,number +2];
    },[number]);


  return (
    <>
      <div style={themeStyle} className="text-center my-4 font-bold text-xl">{number}</div>
      <div className="text-center my-8">
        <input type="number" value={number} onChange={(e)=> setNumber(parseInt(e.target.value))} className="border-2 border-black p-2"/>
      </div>
      
      <List getItems={getItems} />
      <div className = "text-center my-4">
         <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={() => setDark(!dark)}>Toggle Theme</button>
      </div>
    </>
  )
}
export default UseCallback