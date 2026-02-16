export default function VirtualCursor({ x, y }) {
  if (x == null || y == null) return null;

  return (
    <div
      style={{
        position: "fixed",
        left: x,
        top: y,
        width: 16,
        height: 16,
        backgroundColor: "red",
        borderRadius: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: 9999999,
        pointerEvents: "none",
        boxShadow: "0 0 20px red",
      }}
    />
  );
}
