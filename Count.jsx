import React, { use, useState } from 'react'

export default function Count() {
   let[count,setCount]  = useState(0);
//    const inc = () => {
//     setCount (count = count +1)
//    }
 let [nam,setName] = useState("Divyanshu");
 const cng = () => {setName("Adarsh")};
   
  return (
    <div>
        <h1>This count is {count}</h1>
       
        <button onClick={()=>setCount(count++)}>Incremanet count</button>
        <button onClick={()=> setCount(count--)}>Decrement Count</button>
        <button onClick={()=>setCount(count =0)}>Reset</button>
        <br /><br />
         <h2>The Name is {nam}</h2>
        <button onClick={cng}>Name Changer</button>
        
        

    </div>
  )
}
