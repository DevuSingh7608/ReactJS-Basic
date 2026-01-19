import { useState } from 'react' 
import './App.css'
import Hello from './assets/components/hello'
import Props from './assets/components/Props'
import State from './assets/components/State'
import Conditional from './assets/components/Conditional'
import Rendering from './assets/components/Rendering'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Hello/>
    <Props name="Devu"/>
    <State/>
    <Conditional/>
    {/* <Rendering/> */}
    </>
  )
}

export default App
