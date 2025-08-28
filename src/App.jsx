import React from 'react'
import Navbar from './components/Navbar'
import { Routes,Route, useLocation } from 'react-router-dom'
import Home from './Pages/Home';

const App = () => {

  const isOwner=useLocation().pathname.includes("owner");
  return (
    <div>

      {!isOwner&&<Navbar/>}
      <div className='min-h-[70vh]'>

<Routes>


  <Route path='/' element={<Home/>}></Route>
</Routes>


      </div>
    </div>
  )
}

export default App