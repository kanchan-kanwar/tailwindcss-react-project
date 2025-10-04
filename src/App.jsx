import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)
  const myObj = {
    username : "kanchan",
    age : 18
  }
  const myArr = [1,2,3];
  return (
    <>
    <h1 className='bg-green-400 text-black text-xl p-2 rounded-4xl mb-4'> tailwind test</h1>
   
    <Card username="chai aur code" btnText = "click me!" />
    <br />
    <Card username= "kanchan" btnText = "visit me!" />
    </>
  )
}

export default App
