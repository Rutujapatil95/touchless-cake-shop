export default function BackArrow({ visible, side }) {
  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: "50%",
        [side]: 10,
        transform: "translateY(-50%)",
        fontSize: 40,
        color: "red",
        zIndex: 9999998,
        pointerEvents: "none",
        opacity: 0.8,
      }}
    >
      {side === "left" ? "⬅" : "➡"}
    </div>
  );
}
