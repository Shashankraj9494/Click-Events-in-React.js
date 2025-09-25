import React from 'react'

export default function Profilepic() {
    const imageUrl = './src/assets/box4_image.jpg'
    const HandleClick =(e)=>e.target.style.height="400px";
    const HAndleClick2=(e)=>e.target.style.height="200px";
  return (
    <div >
      <img onMouseEnter={(e)=>HandleClick(e)} onMouseLeave={HAndleClick2} src={imageUrl}></img>
    </div>
  )
}
