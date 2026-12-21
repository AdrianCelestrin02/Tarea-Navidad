export default function Cuadrado({ color, children }) {
  return (
    <div className="cuadrado" style={{ background: color }}>
      {children}
    </div>
  );
}