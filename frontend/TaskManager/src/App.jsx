import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import * as CONSTANT from "../src/Routes/Route"
import Login from './Pages/Guest/Login'
import Register from './Pages/Guest/Register'
import ProtectedRouteComponent from './Components/ProtectedRouteComponent'
import Task from './Pages/Auth/Task'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Navigate to={CONSTANT.FRONTEND_LOGIN} />} />
        <Route path={CONSTANT.FRONTEND_LOGIN} element={<Login/>} />
        <Route path={CONSTANT.FRONTEND_REGISTER} element={<Register/>} />
        <Route element={<ProtectedRouteComponent/>} >
          <Route path={CONSTANT.FRONTEND_TASK} element={<Task />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
