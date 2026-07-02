import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Regi from './components/Regi'
import Tab from './components/Tab'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

<h1>Welcome to Register Page</h1>

 <Regi/>
 <Tab/>
    </>
  )
}

export default App
