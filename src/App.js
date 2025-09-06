import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Create from "./Create"
import Read from "./Read"
import Nav from "./Nav"
// import Sort from "./Sort"
// import Update from "./Update"
import { useState } from 'react'
import UserContext from './UserContext'

const App = () => {
        const [array, setArray] = useState([]); // Global user data

  return (
    <UserContext.Provider value={{ array, setArray }}>

    <BrowserRouter>
    <Nav/>
    <Routes>
      <Route path="/" element={<Create/>}/>
      {/* <Route path="/Update" element={<Update/>}/> */}
      <Route path="/Read" element={<Read/>}/>
      {/* <Route path="/Sort" element={<Sort/>}/> */}
    </Routes>
    </BrowserRouter>
    </UserContext.Provider>
  )
}

export default App