import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let[counter,setCounter]=useState(25)

  // let counter= 1
  const addValue = () => {
    if(counter<=19){ console.log("value added",counter);
     counter=counter+1
  setCounter(counter)}
  else{
    console.log("your adding limit reached")
  }
    
  }

  const removeValue = () => {
    if(counter>=1){
      console.log("value removed",counter);
  setCounter(counter-1)
    }
    else{
      console.log("you have reached the lowest limit")
    }
  }
  

  return (
    <>
    <h1>Chai Aur React</h1>
    <h3>Counter Value:{ counter}</h3>  

    <button
    onClick={addValue}>Add Value{counter}</button>
    <br />
    <button
    onClick={removeValue}>Remove Value{counter}</button>
    <p>Footer{counter}</p>
    </>
  )
}
    
    
export default App
