import { useState } from "react";
 import Copa from "./components/Copa";
 import Boton from "./components/Boton";
 import Cuadrado from "./components/Cuadrado";
 import Maceta from "./components/Maceta";
 import Tronco from "./components/Tronco";
import "./App.css";

export default function App() {
  const [encendido, setEncendido] = useState(false);

  return (
    <main>
      <h1>Feliz Navidad 2026</h1>
      <div className="arbol">
        <Copa filas={6} encendido={encendido} />
        <Tronco />
        <Maceta />
      </div>
      <Boton onClick={() => setEncendido(!encendido)} />
    </main>
  );
}