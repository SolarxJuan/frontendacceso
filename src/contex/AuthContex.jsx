import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [nombre, setNombre] = useState("");   // 👈 aquí declaras el estado

  const guardarToken = (tk) => {
    setToken(tk);
  };

  const guardarNombre = (name) => {
    setNombre(name);
  };

  return (
    <AuthContext.Provider value={{ token, guardarToken, nombre, guardarNombre }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};