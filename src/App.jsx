import './App.css'
import Inputs from './pages/Inputs/Inputs'
import Users from './pages/Users/Users'
import { Routes , Route } from 'react-router'

function App() {

  return (
    <>
    <Routes>
        <Route path='/' element={< Inputs /> } />
        <Route path='users' element={<Users/>} />    
    </Routes>  
    </>
  )
}

export default App
