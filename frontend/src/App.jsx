import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import AddProduct from './components/AddProduct.jsx'
import UpdateProduct from './components/UpdateProduct.jsx'


import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <ToastContainer position='top-right'/>
     
     
      <Routes>
        <Route path='/' element={<Home />} />
         <Route path='/AddProduct' element={<AddProduct />}/>
         <Route path='/UpdateProduct/:id' element={<UpdateProduct />}/>
       
        <Route path='*' element={<div className='text-3xl font-bold text-center mt-20'>404 Not Found</div>}></Route>

      </Routes>
    
    </div>
  )
}



export default App