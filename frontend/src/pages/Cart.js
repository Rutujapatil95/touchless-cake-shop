// import { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useMic } from "../contexts/MicContext";
// import { cart } from "../Data/cartStore";
// import "../styles/main.css";

// export default function Cart({ cursor }) {
//   const navigate = useNavigate();
//   const checkoutRef = useRef(null);

//   const [heardText, setHeardText] = useState("");

//   /* ---------------- GLOBAL MIC ---------------- */
//   const { transcript, isListening } = useMic();

//   /* ---------------- SPEAK ---------------- */
//   const speak = (msg) => {
//     if (!window.speechSynthesis) return;
//     window.speechSynthesis.cancel();
//     const u = new SpeechSynthesisUtterance(msg);
//     u.lang = "en-US";
//     window.speechSynthesis.speak(u);
//   };

//   /* ---------------- HELPER ---------------- */
//   const isOver = (ref) => {
//     if (!ref.current || !cursor) return false;
//     const r = ref.current.getBoundingClientRect();
//     return (
//       cursor.x >= r.left &&
//       cursor.x <= r.right &&
//       cursor.y >= r.top &&
//       cursor.y <= r.bottom
//     );
//   };

//   /* ---------------- GESTURE CLICK ---------------- */
//   useEffect(() => {
//     if (!cursor?.click) return;

//     if (isOver(checkoutRef)) {
//       speak("Proceeding to payment");
//       navigate("/checkout");
//     }
//   }, [cursor, navigate]);

//   /* ---------------- VOICE COMMAND HANDLER ---------------- */
//   useEffect(() => {
//     if (!transcript) return;

//     const text = transcript.toLowerCase().trim();
//     setHeardText(text);

//     console.log("🎤 HEARD (CART):", text);

//     if (
//       text.includes("checkout") ||
//       text.includes("payment") ||
//       text.includes("proceed")
//     ) {
//       speak("Proceeding to payment");
//       navigate("/checkout");
//       return;
//     }

//     if (text.includes("go back") || text.includes("home")) {
//       speak("Going back to home");
//       navigate("/");
//       return;
//     }
//   }, [transcript, navigate]);

//   /* ---------------- UI ---------------- */
//   return (
//     <div className="cart-page fade-in">
//       <h1>🛒 Your Cart</h1>

//       {cart.length === 0 ? (
//         <p>No items in cart</p>
//       ) : (
//         cart.map((item, i) => (
//           <div className="cart-item" key={i}>
//             <img src={item.image} alt={item.name} />
//             <div>
//               <h3>{item.name}</h3>
//               <p>Qty: {item.qty}</p>
//               <p>₹ {item.price}</p>
//               {item.address && (
//                 <p style={{ fontSize: 12, color: "#555" }}>📍 {item.address}</p>
//               )}
//             </div>
//           </div>
//         ))
//       )}

//       {heardText && (
//         <div style={{ marginTop: 10, color: "#555" }}>
//           🎧 Heard: <b>{heardText}</b>
//         </div>
//       )}

//       {cart.length > 0 && (
//         <>
//           {isListening && (
//             <div style={{ marginTop: 10, color: "#2ecc71" }}>
//               🎤 Voice Active...
//             </div>
//           )}

//           <button
//             ref={checkoutRef}
//             className="checkout-btn"
//             style={{ marginTop: 16 }}
//             onClick={() => navigate("/checkout")}
//           >
//             Proceed to Payment
//           </button>
//         </>
//       )}
//     </div>
//   );
// }












































import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMic } from "../contexts/MicContext";
import { cart } from "../Data/cartStore";
import "../styles/cart.css";

export default function Cart({ cursor }) {
  const navigate = useNavigate();
  const checkoutRef = useRef(null);

  const [heardText, setHeardText] = useState("");

  const { transcript, isListening } = useMic();

  /* ---------------- SPEAK ---------------- */
  const speak = (msg) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(msg);
    u.lang = "en-US";
    window.speechSynthesis.speak(u);
  };

  /* ---------------- HELPER ---------------- */
  const isOver = ref => {
    if (!ref.current || !cursor) return false;
    const r = ref.current.getBoundingClientRect();
    return (
      cursor.x >= r.left &&
      cursor.x <= r.right &&
      cursor.y >= r.top &&
      cursor.y <= r.bottom
    );
  };

  /* ---------------- GESTURE CLICK ---------------- */
  useEffect(() => {
    if (!cursor?.click) return;

    if (isOver(checkoutRef)) {
      speak("Proceeding to payment");
      navigate("/checkout");
    }
  }, [cursor, navigate]);

  /* ---------------- VOICE COMMAND ---------------- */
  useEffect(() => {
    if (!transcript) return;

    const text = transcript.toLowerCase().trim();
    setHeardText(text);

    if (
      text.includes("checkout") ||
      text.includes("payment") ||
      text.includes("proceed")
    ) {
      speak("Proceeding to payment");
      navigate("/checkout");
      return;
    }

    if (text.includes("go back") || text.includes("home")) {
      speak("Going back to home");
      navigate("/");
      return;
    }

  }, [transcript, navigate]);

  /* ---------------- TOTAL ---------------- */
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="cart-wrapper">

      <div className="cart-container">

        <h1>🛒 Your Cart</h1>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <p>No items in cart</p>
            <button onClick={() => navigate("/")}>
              Browse Cakes
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item, i) => (
                <div className="cart-item" key={i}>
                  <img src={item.image} alt={item.name} />

                  <div className="item-info">
                    <h3>{item.name}</h3>
                    <p>Qty: {item.qty}</p>
                    <p>₹ {item.price}</p>

                    {item.address && (
                      <p className="address">
                        📍 {item.address}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* SUMMARY */}
            <div className="cart-summary">
              <h3>Total</h3>
              <h2>₹ {total}</h2>
            </div>

            {heardText && (
              <div className="heard">
                🎧 Heard: <b>{heardText}</b>
              </div>
            )}

            {isListening && (
              <div className="voice-active">
                🎤 Voice Active...
              </div>
            )}

            <button
              ref={checkoutRef}
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Payment →
            </button>
          </>
        )}

      </div>
    </div>
  );
}
