import React, { useState, useEffect } from "react";
import Home from "./pages/Home";
import { auth } from "./firebase";
import Login from "./components/login";
import Register from "./components/register";

function App() {
  const [screen, setScreen] = useState("login"); // "login", "register", "home"
  const [user, setUser] = useState(null);

  // Detectar si hay un usuario logueado en Firebase
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setScreen("home");
      } else {
        setUser(null);
        setScreen("login");
      }
    });
    return () => unsubscribe();
  }, []);

  const handleScreenChange = (target) => setScreen(target);

  return (
    <div>
      {screen === "login" && !user && (
        <>
          <Login onLogin={() => setScreen("home")} />
          <p>
            ¿No tenés cuenta?{" "}
            <button onClick={() => handleScreenChange("register")}>Registrate</button>
          </p>
        </>
      )}

      {screen === "register" && !user && (
        <>
          <Register onRegister={() => setScreen("home")} />
          <p>
            ¿Ya tenés cuenta?{" "}
            <button onClick={() => handleScreenChange("login")}>Iniciar sesión</button>
          </p>
        </>
      )}

      {screen === "home" && user && <Home />}
    </div>
  );
}

export default App;

