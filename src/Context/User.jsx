import React from 'react'
import { useContext } from 'react'
import { ThemeContext } from './UseContext'

const User = () => {
    
    const theme = useContext(ThemeContext);

    const textStyle = {
        color: theme === 'light' ? 'black' : 'white',
        backgroundColor: theme === 'light' ? 'white' : 'black'
    }

  return (
    <>
      <div style={textStyle} className="text-center my-4 font-bold">User</div>
    </>
  )
}

export default User