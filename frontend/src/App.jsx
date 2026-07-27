import React from 'react'
import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Comp/Login'
import Register from './Comp/Register'
import Reset_pwd from './Comp/Reset_pwd'
import Home from './Comp/Home'
import Add_product from './Comp/Add_product'
import All_product from './Comp/All_product'
import About from './Comp/About'
import My_cart from './Comp/My_cart'
import My_orders from './Comp/My_orders'
import Book_product from './Comp/Book_product'
import Payment from './Comp/Payment'
import Logout from './Comp/Logout'
import Footer from './Comp/Footer'
import Nav from './Comp/Nav'
import Ct from './Comp/Ct'
import "./App.css"

const App = () => {
  const [token,setToken]=useState("")
  const [user,setUser]=useState(null)

  const obj={token,setToken,user,setUser};

  return (
    <BrowserRouter>
    <Ct.Provider value={obj}>
      <Nav />
      <Routes>
        <Route path="/" element={<Login />}/>
        <Route path="/register" element={<Register />}/>
        <Route path="/resetpwd" element={<Reset_pwd />}/>
        <Route path="/home" element={<Home />}/>
        <Route path="/addproducts" element={<Add_product />}/>
        <Route path="/allproducts" element={<All_product />}/>
        <Route path="/about" element={<About />}/>
        <Route path="/mycart" element={<My_cart />}/>
        <Route path="/myorders" element={<My_orders />}/>
        <Route path="/book/:id" element={<Book_product />}/>
        <Route path="/payment" element={<Payment />}/>
        <Route path="/logout" element={<Logout />}/>
      </Routes>
      {token && <Footer />}
    </Ct.Provider>
    </BrowserRouter>
  )
}
export default App