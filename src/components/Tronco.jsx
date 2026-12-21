import Cuadrado from "./Cuadrado";

export default function Tronco() {
  return Array.from({ length: 4 }, (_, f) => (
    <div className="fila" key={f}>
      <Cuadrado color="#d9b9a8" />
      <Cuadrado color="#d9b9a8" />
    </div>
  ));
}