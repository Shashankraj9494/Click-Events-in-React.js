import React from 'react'

export default function Button() {
    // const handleClick=()=> console.log("Dont Click Me")
    // const handleClick2=(name)=> console.log(`${name} Stop Clicking Me!!`)
    // let count = 0;
    // const handleClick3=(name)=>{
    // if(count<3){
    //     count++;
    //     console.log(`${name} you clicked me ${count} times`)
    // }
    //     else{
    //         console.log(`${name} Stop Clicking me!`)
    //     }
    // }
    const handleClick4=(e)=>{
        e.target.textContent = "Ouch!🤕";
    }
  return (
    <div>
      <button onDoubleClick={(e)=>handleClick4(e)}>Click Me!😄</button>
    </div>
  )
}
