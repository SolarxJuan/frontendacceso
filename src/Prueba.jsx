import { useEffect } from "react";
import { useAuth } from "./contex/AuthContex";

function Prueba() {
  const {nombre} = useAuth();
  const {token}= useAuth();

  useEffect(() => {
    const traer = async () => {
      const respuesta = await fetch("http://localhost:4000/api/prueba", {
        method: "GET",
        headers: {
          Authorization: "Bearer " + token
        }
      });
      const res = await respuesta.json();
      console.log(res);
    };

    if (token) {
      traer();
    }
  }, [token]);

  return (
    <div>
      <h1>Prueba</h1>
      <h1>El usuario es: {nombre}</h1>
    </div>
  );
}

export default Prueba;