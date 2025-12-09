
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Login from "./Login";
import Register from "./Register";
import Prueba from "./Prueba";
import { AuthProvider, useAuth } from "./contex/AuthContex";
import { Navigate } from "react-router-dom";

function App(){
  return(
    <div>
      <AuthProvider></AuthProvider>
      <BrowserRouter>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Register></Register>}></Route>
        <Route path="/Login" element={<Login></Login>}></Route>
        <Route path="/prueba" element={
          <AuthProvider>
            <Prueba></Prueba>
          </AuthProvider>
        }>

        </Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App

function RequireAuth({children}){
  const {token}=useAuth();
  if(!token){
  return <Navigate to= "/Login"></Navigate>
  }
  else{
    return children
  }
}