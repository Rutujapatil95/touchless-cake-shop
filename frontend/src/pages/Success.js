// import { useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import confetti from "canvas-confetti";
// import "../styles/main.css";

// export default function Success({ cursor }) {
//   const navigate = useNavigate();
//   const homeRef = useRef(null);

//   useEffect(() => {
//     // 🎉 Center blast
//     confetti({
//       particleCount: 150,
//       spread: 90,
//       origin: { y: 0.6 },
//     });

//     // 🔥 Side fire
//     setTimeout(() => {
//       confetti({
//         particleCount: 120,
//         angle: 60,
//         spread: 70,
//         origin: { x: 0 },
//       });
//       confetti({
//         particleCount: 120,
//         angle: 120,
//         spread: 70,
//         origin: { x: 1 },
//       });
//     }, 400);
//   }, []);

//   useEffect(() => {
//     if (!cursor?.x || !cursor?.y || !cursor?.click) return;
//     if (!homeRef.current) return;

//     const r = homeRef.current.getBoundingClientRect();
//     const inside =
//       cursor.x >= r.left &&
//       cursor.x <= r.right &&
//       cursor.y >= r.top &&
//       cursor.y <= r.bottom;

//     if (inside) {
//       navigate("/");
//     }
//   }, [cursor, navigate]);

//   return (
//     <div className="page center success fade-in">
//       <h1>🎉 Payment Successful!</h1>
//       <p>Your cake will be delivered soon 🍰</p>

//     <button
//   ref={homeRef}
//   className="cart-btn"
//   onClick={() => navigate("/")}
// >
//   Back to Home
// </button>

//     </div>
//   );
// }




























import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMic } from "../contexts/MicContext";
import confetti from "canvas-confetti";
import "../styles/success.css";

export default function Success({ cursor }) {
  const navigate = useNavigate();

  const homeRef = useRef(null);
  const backRef = useRef(null);

  const [heard, setHeard] = useState("");
  const lastCommandRef = useRef("");

  const { transcript } = useMic();

  /* 🎉 CONFETTI */
  useEffect(() => {
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.6 },
    });

    setTimeout(() => {
      confetti({
        particleCount: 120,
        angle: 60,
        spread: 70,
        origin: { x: 0 },
      });

      confetti({
        particleCount: 120,
        angle: 120,
        spread: 70,
        origin: { x: 1 },
      });
    }, 400);
  }, []);

  /* 🖐 GESTURE NAVIGATION */
  useEffect(() => {
    if (!cursor?.x || !cursor?.y || !cursor?.click) return;

    const isInside = (ref) => {
      if (!ref.current) return false;
      const r = ref.current.getBoundingClientRect();
      return (
        cursor.x >= r.left &&
        cursor.x <= r.right &&
        cursor.y >= r.top &&
        cursor.y <= r.bottom
      );
    };

    if (isInside(backRef)) {
      navigate("/payment", { replace: true });
    }

    if (isInside(homeRef)) {
      navigate("/", { replace: true });
    }

  }, [cursor, navigate]);

  /* 🎤 VOICE NAVIGATION */
  useEffect(() => {
    if (!transcript) return;

    const text = transcript.toLowerCase().trim();

    // Prevent duplicate command trigger
    if (text === lastCommandRef.current) return;

    lastCommandRef.current = text;
    setHeard(text);

    /* ---- GO BACK TO PAYMENT ---- */
    if (
      text.includes("go back") ||
      text.includes("back screen") ||
      text.includes("previous")
    ) {
      navigate("/payment", { replace: true });
      return;
    }

    /* ---- GO HOME ---- */
    if (
      text.includes("go home") ||
      text.includes("home screen")
    ) {
      navigate("/", { replace: true });
      return;
    }

  }, [transcript, navigate]);

  return (
    <div className="success-wrapper">
      <div className="success-card">

        <div className="success-icon">🎉</div>

        <h1>Payment Successful!</h1>
        <p>Your cake will be delivered soon 🍰</p>

        {heard && (
          <div className="heard">
            🎧 Heard: <b>{heard}</b>
          </div>
        )}

        {/* BACK TO PAYMENT */}
        <button
          ref={backRef}
          className="home-btn"
          onClick={() => navigate("/payment", { replace: true })}
          style={{ marginBottom: 15 }}
        >
          ← Back to Payment
        </button>

        {/* GO HOME */}
        <button
          ref={homeRef}
          className="home-btn"
          onClick={() => navigate("/", { replace: true })}
        >
          Go to Home →
        </button>

      </div>
    </div>
  );
}
