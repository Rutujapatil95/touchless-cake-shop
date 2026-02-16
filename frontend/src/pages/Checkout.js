// import { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useMic } from "../contexts/MicContext";

// export default function Checkout({ cursor }) {
//   const navigate = useNavigate();
//   const payRef = useRef(null);
//   const locked = useRef(false);

//   const [heard, setHeard] = useState("");

//   /* ---------------- GLOBAL MIC ---------------- */
//   const { transcript, isListening } = useMic();

//   /* ---------------- SPEAK ---------------- */
//   const speak = (msg) => {
//     window.speechSynthesis.cancel();
//     const u = new SpeechSynthesisUtterance(msg);
//     u.lang = "en-US";
//     window.speechSynthesis.speak(u);
//   };

//   /* ---------------- GESTURE CLICK ---------------- */
//   useEffect(() => {
//     if (!cursor?.x || !cursor?.y || !cursor?.click || locked.current) return;

//     const r = payRef.current?.getBoundingClientRect();
//     if (!r) return;

//     const inside =
//       cursor.x > r.left &&
//       cursor.x < r.right &&
//       cursor.y > r.top &&
//       cursor.y < r.bottom;

//     if (inside) {
//       locked.current = true;
//       speak("Proceeding to payment");
//       navigate("/payment");

//       setTimeout(() => (locked.current = false), 1000);
//     }
//   }, [cursor, navigate]);

//   /* ---------------- VOICE COMMAND HANDLER ---------------- */
//   useEffect(() => {
//     if (!transcript) return;

//     const text = transcript.toLowerCase().trim();
//     setHeard(text);

//     console.log("🎤 CHECKOUT HEARD:", text);

//     if (
//       text.includes("proceed") ||
//       text.includes("payment") ||
//       text.includes("continue")
//     ) {
//       speak("Proceeding to payment");
//       navigate("/payment");
//       return;
//     }

//     if (text.includes("go back") || text.includes("cart")) {
//       speak("Going back to cart");
//       navigate("/cart");
//       return;
//     }

//   }, [transcript, navigate]);

//   return (
//     <div className="page center">
//       <h2>💳 Checkout</h2>

//       <p>Payment Method: <b>Select Below</b></p>
//       <p>Amount Payable: <b>₹ 529</b></p>

//       {isListening && (
//         <div style={{ marginBottom: 10, color: "#2ecc71" }}>
//           🎤 Voice Active...
//         </div>
//       )}

//       {heard && (
//         <p>🎧 Heard: <b>{heard}</b></p>
//       )}

//       <button
//         ref={payRef}
//         className="cart-btn"
//         onClick={() => navigate("/payment")}
//       >
//         Proceed to Payment →
//       </button>
//     </div>
//   );
// }














































import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMic } from "../contexts/MicContext";
import "../styles/checkout.css";

export default function Checkout({ cursor }) {
  const navigate = useNavigate();
  const payRef = useRef(null);
  const locked = useRef(false);

  const [heard, setHeard] = useState("");

  const { transcript, isListening } = useMic();

  /* ---------------- SPEAK ---------------- */
  const speak = (msg) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(msg);
    u.lang = "en-US";
    window.speechSynthesis.speak(u);
  };

  /* ---------------- GESTURE CLICK ---------------- */
  useEffect(() => {
    if (!cursor?.x || !cursor?.y || !cursor?.click || locked.current) return;

    const r = payRef.current?.getBoundingClientRect();
    if (!r) return;

    const inside =
      cursor.x > r.left &&
      cursor.x < r.right &&
      cursor.y > r.top &&
      cursor.y < r.bottom;

    if (inside) {
      locked.current = true;
      speak("Proceeding to payment");
      navigate("/payment");

      setTimeout(() => (locked.current = false), 1000);
    }
  }, [cursor, navigate]);

  /* ---------------- VOICE COMMAND ---------------- */
  useEffect(() => {
    if (!transcript) return;

    const text = transcript.toLowerCase().trim();
    setHeard(text);

    if (
      text.includes("proceed") ||
      text.includes("payment") ||
      text.includes("continue")
    ) {
      speak("Proceeding to payment");
      navigate("/payment");
      return;
    }

    if (text.includes("go back") || text.includes("cart")) {
      speak("Going back to cart");
      navigate("/cart");
      return;
    }

  }, [transcript, navigate]);

  return (
    <div className="checkout-wrapper">

      <div className="checkout-card">

        <h2>💳 Checkout</h2>

        <div className="summary">
          <div className="row">
            <span>Payment Method</span>
            <b>Select Below</b>
          </div>

          <div className="row total">
            <span>Amount Payable</span>
            <b>₹ 529</b>
          </div>
        </div>

        {isListening && (
          <div className="voice-active">
            🎤 Voice Active...
          </div>
        )}

        {heard && (
          <div className="heard">
            🎧 Heard: <b>{heard}</b>
          </div>
        )}

        <button
          ref={payRef}
          className="pay-btn"
          onClick={() => navigate("/payment")}
        >
          Proceed to Payment →
        </button>

      </div>
    </div>
  );
}
