import React from 'react'
import Home from '../components/home'
import Login from '../components/login'
import Signup from '../components/signup'
import { Routes, Route } from 'react-router-dom'
import PageNotFound from '../components/PageNotfound'

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        {/* 404 page */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </div>
  )
}

export default App
