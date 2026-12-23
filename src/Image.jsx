import React from 'react'
import "./style.css"
const Image = () => {
  return (
    <div>
        <img className="img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE2vctkEoaubBnsPO2x3zrdkFbMabnlDlpc-OJfVLMHA&s=10" alt="pic"/>
        <div className='content'>
          <div className='text'>
            <h1>OG is back!!</h1>
          </div>
          <div className="button">
            <button className='btn'>Click to reveal</button>   
          </div>
          <div className="img2">
            <img className="i" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJcnKedGQ_5HXExpm1YuZJ8N6_FfTcuU1O1F2I82S2-Q&s=10"/>
          </div>
        </div>
    </div>
  )
}

export default Image