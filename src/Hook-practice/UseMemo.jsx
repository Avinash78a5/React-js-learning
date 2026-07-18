import React from 'react'
import { useState, useMemo } from 'react'


const UseMemo = () => {
  
  const [number, setNumber] = useState(0);

  const doubleNumber = useMemo(()=> slowFunction(number), [number]);

  const [dark,setDark] = useState(false);  
  const themeStyle = {
    backgroundColor : dark ? 'black' : 'white',
    color : dark ? 'white' : 'black',
  };
  
  return (
    <> 
        <div className = "text-center my-8">
            <input type="number" value={number} onChange={(e) => setNumber(e.target.value)} className="border-2 border-black p-2"/>
        </div>
        <div style={themeStyle} className="text-center my-4 font-bold text-xl">{doubleNumber}</div>

        <div className = "text-center my-4">
         <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={() => setDark(!dark)}>Toggle Theme</button>
        </div>
    </>
  )


  function slowFunction(num){
    console.log('Calling Slow Function');
    // for(let i=0; i<=1000000000; i++){}
    return num * 2;
  }
}

export default UseMemo