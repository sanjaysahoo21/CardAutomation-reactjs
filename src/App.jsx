import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


const App = () => {
    var cardItems = [ 
  {
    "image" : reactLogo,
    "cost:" : 2000,
    "brand" : "snitch"
  },
  {
    "image" : reactLogo,
    "cost" : 3000,
    "brand" : "Roadster"
  },
  {
    "image" : reactLogo,
    "cost" : 4999,
    "brand" : "Highlander"
  },
]

  return (
    <div className='parent'>
      {
        cardItems.map((ele,index) => (
            <div className='card' key={index}>
              <div className='image'>
                <img src={ele.image}/>
              </div>
              <div className='info'>
                <div className='cardCost'>Cost : {ele.cost}</div>
                <div className='CardBrand'>Brand : {ele.brand}</div>
              </div>
            </div>
        ))
      }
    </div>
  )

}

export default App
