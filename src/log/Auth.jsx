import React, { useState } from "react";

export const AuthContext = React.createContext();

export function Authprovder({ children }) {
  const [user, setUser] = useState(() => {
    const name = localStorage.getItem("name");
    const email = localStorage.getItem("email");
    return name ? { name, email } : null;
  });
  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
