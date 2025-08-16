import React from 'react'
import {BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Categories from './components/Categories'
import Products from './components/Products'
import DashboardHome from './pages/DashboardHome'
const App = () => {
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard/>}>
        <Route index element={<DashboardHome />} /> 
        <Route path='categories' element={<Categories/>}/>
        <Route path='products' element={<Products/>}/>
         
        </Route>
      </Routes>
    </Router>
    </>
  )
}

export default App