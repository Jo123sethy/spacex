import React from 'react'
import Home from './components/Home'
import data from "./container/Container";


const App = () => {
  return (
    <div>
       <Home items={data} />     
    </div>
  )
}

export default App
