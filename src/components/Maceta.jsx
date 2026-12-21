import Cuadrado from "./Cuadrado";

export default function Maceta() {
  return Array.from({ length: 2 }, (_, f) => (
    <div className="fila" key={f}>
      {[0, 1, 2, 3].map((c) => (
        <Cuadrado key={c} color="#1c1c1c" />
      ))}
    </div>
  ));
}