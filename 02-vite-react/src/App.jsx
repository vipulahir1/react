import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

    let [counter, setcounter] = useState(10)

    // let counter = 10
    function add(){
      if(counter < 50){
        setcounter(counter++)
      }
      else{
        setcounter(counter)
      }
    }

    function remove(){
      if(counter > 0){
        setcounter(counter--)
      }
      else{
        setcounter(counter)
      }
    }
  return (
    <>
     <h1>welcome to mahindra airlines</h1>
     <h2>conter value: {counter}</h2>

     <div>
      <button onClick={add}>add value {counter} </button>
      <button onClick={remove}>remove value {counter} </button>
     </div>
    </>
  )
}

export default App
