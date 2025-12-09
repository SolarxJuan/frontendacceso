import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./contex/AuthContex";
/**/
function Login(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate=useNavigate();
    const{guardarToken}=useAuth();

async function guardar(e) {
    e.preventDefault();
    const respuesta=await fetch("http://localhost:4000/api/login", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify([email,password])
    })
    const data=await respuesta.json();
    console.log(data);


    guardarToken(data.token)
    guardarNombre(data.usuario.nombre)
    console.log(data.usuario.nombre);
    navigate("/prueba");
    
}
return(
<form onSubmit={guardar}>
    <h2>Login</h2>
    <input type="email" placeholder="email" onChange={(event)=>setEmail(event.target.value)} required />
    <input type="password" placeholder="password" onChange={(event)=>setPassword(event.target.value)} required />
    <button type="submit">Register</button>
</form>
)
}
export default Login;