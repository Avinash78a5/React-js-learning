import React from 'react'
import Container from './Container'
import {useState,useContext,createContext} from 'react';


export const ThemeContext = createContext();

const UseContext = () => {

    const [theme,setTheme] = useState('light');

    const toggleTheme = () => {
        setTheme((prev)=>(
            prev === 'light' ? 'dark' : 'light'
        ));
    }

    //ThemeContext.provider is also used to pass the value to the child component and we can access that value in the child component using useContext hook.
  return (
    <ThemeContext.Provider value={theme}>
      <p className="text-center font-bold text-xl my-4">Start component</p>
      <div className="text-center font-bold text-xl my-4">
        <button className="p-4 bg-blue-600 text-amber-50" onClick={toggleTheme}>Toggle Theme</button>
      </div>
      <Container />
    </ThemeContext.Provider>
  )
}

export default UseContext;