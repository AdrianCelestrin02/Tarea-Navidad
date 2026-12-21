import Cuadrado from "./Cuadrado";

const COLORES_LUCES = ["red", "gold", "deepskyblue", "hotpink"];

export default function Copa({ filas, encendido }) {
  return Array.from({ length: filas }, (_, f) => (
    <div className="fila" key={f}>
      {Array.from({ length: f + 1 }, (_, c) => {
        const tieneLuz = (f * 2 + c) % 3 === 0;
        const color = COLORES_LUCES[(f + c) % 4];
        return (
          <Cuadrado key={c} color="#b3f2b8">
            {tieneLuz && (
              <div
                className={encendido ? "luz parpadeo" : "luz"}
                style={{ background: encendido ? color : "#8a8a4a", color }}
              />
            )}
          </Cuadrado>
        );
      })}
    </div>
  ));
}