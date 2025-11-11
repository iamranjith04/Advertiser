import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './Components/Home.jsx'
import Login from './Components/Login.jsx'
import Store from './Components/Store.jsx'
import Customer from './Components/Customer.jsx'
function App() {
  return (
    <>
      <Router>
        <h1>Advertiser App</h1>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/store' element={<Store />} />
          <Route path='/customer' element={<Customer />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
