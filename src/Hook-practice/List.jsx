import React from 'react'
import { useState, useEffect } from 'react'


const List = ({getItems}) => {

    const [items,setItems] = useState([]);

    useEffect(()=>{
        console.log('getItems called when number changes');
        setItems(getItems());
    },[getItems]);

  return (
    <div className="text-center my-4 font-bold text-xl">
        {items.map((item,index)=>{
            return <p key={index}>{item}</p>
        })}
    </div>
  )
}

export default List