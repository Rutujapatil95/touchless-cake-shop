// import { useNavigate } from "react-router-dom";
// import { useEffect, useRef, useState } from "react";

// export default function CakeCard({ cake, cursor }) {
//   const ref = useRef(null);
//   const navigate = useNavigate();

//   const [hovered, setHovered] = useState(false);

//   const hoverTimerRef = useRef(null);
//   const hasSpokenRef = useRef(false);
//   const navLockRef = useRef(false);

//   /* ---------------- SPEAK ---------------- */
//   const speak = (msg) => {
//     if (!window.speechSynthesis) return;
//     window.speechSynthesis.cancel();
//     const u = new SpeechSynthesisUtterance(msg);
//     u.lang = "en-US";
//     window.speechSynthesis.speak(u);
//   };

//   /* ---------------- GESTURE LOGIC ---------------- */
//   useEffect(() => {
//     if (!ref.current || cursor?.x == null || cursor?.y == null) return;

//     const r = ref.current.getBoundingClientRect();
//     const inside =
//       cursor.x >= r.left &&
//       cursor.x <= r.right &&
//       cursor.y >= r.top &&
//       cursor.y <= r.bottom;

//     setHovered(inside);

//     /* ---------- MAGIC PREVIEW (2s hover) ---------- */
//     if (inside && !hoverTimerRef.current && !hasSpokenRef.current) {
//       hoverTimerRef.current = setTimeout(() => {
//         speak(`${cake.name}. Price rupees ${cake.price}`);
//         hasSpokenRef.current = true;
//       }, 2000);
//     }

//     if (!inside) {
//       clearTimeout(hoverTimerRef.current);
//       hoverTimerRef.current = null;
//       hasSpokenRef.current = false;
//       navLockRef.current = false;
//     }

//     /* ---------- GESTURE CLICK ---------- */
//     if (inside && cursor.click && !navLockRef.current) {
//       navLockRef.current = true;
//       navigate(`/cake/${cake.id}`);
//     }
//   }, [cursor, cake, navigate]);

//   return (
//     <div
//       ref={ref}
//       className="cake-card"
//       style={{
//         outline: hovered ? "3px solid red" : "none",
//         transform: hovered ? "scale(1.04)" : "scale(1)",
//         transition: "0.2s ease",
//         cursor: "pointer",
//       }}
//       onClick={() => navigate(`/cake/${cake.id}`)}
//     >
//       <span className="badge">Best Seller</span>
//       <img src={cake.image} alt={cake.name} />
//       <h4>{cake.name}</h4>
//       <p className="price">₹ {cake.price}</p>
//     </div>
//   );
// }













































import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "../styles/cakecard.css";

export default function CakeCard({ cake, cursor }) {
  const ref = useRef(null);
  const navigate = useNavigate();

  const [hovered, setHovered] = useState(false);

  const hoverTimerRef = useRef(null);
  const hasSpokenRef = useRef(false);
  const navLockRef = useRef(false);

  /* ---------------- SPEAK ---------------- */
  const speak = (msg) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(msg);
    u.lang = "en-US";
    window.speechSynthesis.speak(u);
  };

  /* ---------------- GESTURE LOGIC ---------------- */
  useEffect(() => {
    if (!ref.current || cursor?.x == null || cursor?.y == null) return;

    const r = ref.current.getBoundingClientRect();
    const inside =
      cursor.x >= r.left &&
      cursor.x <= r.right &&
      cursor.y >= r.top &&
      cursor.y <= r.bottom;

    setHovered(inside);

    /* ---------- 2s VOICE PREVIEW ---------- */
    if (inside && !hoverTimerRef.current && !hasSpokenRef.current) {
      hoverTimerRef.current = setTimeout(() => {
        speak(`${cake.name}. Price rupees ${cake.price}`);
        hasSpokenRef.current = true;
      }, 2000);
    }

    if (!inside) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
      hasSpokenRef.current = false;
      navLockRef.current = false;
    }

    /* ---------- GESTURE CLICK ---------- */
    if (inside && cursor.click && !navLockRef.current) {
      navLockRef.current = true;
      navigate(`/cake/${cake.id}`);
    }
  }, [cursor, cake, navigate]);

  return (
    <div
      ref={ref}
      className={`cake-card ${hovered ? "hovered" : ""}`}
      onClick={() => navigate(`/cake/${cake.id}`)}
    >
      <span className="badge">Best Seller</span>

      <div className="image-wrapper">
        <img src={cake.image} alt={cake.name} />
      </div>

      <h4>{cake.name}</h4>
      <p className="price">₹ {cake.price}</p>

      {/* ================= HOVER BUBBLE ================= */}
      <div className={`hover-bubble ${hovered ? "show" : ""}`}>
        <h4>{cake.name}</h4>
        <p>⭐ {cake.rating || 4.5}</p>
        <p>💰 ₹ {cake.price}</p>
        <p>🎂 {cake.weight}</p>
      </div>
    </div>
  );
}
