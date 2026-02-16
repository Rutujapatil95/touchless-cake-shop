
// import { useParams, useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";
// import { useMic } from "../contexts/MicContext";
// import cakes from "../Data/Cakes";
// import { addToCart } from "../Data/cartStore";
// import "../styles/main.css";

// export default function CakeDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const cake = cakes.find(c => c.id === id);

//   const [qty, setQty] = useState(1);
//   const [address, setAddress] = useState("");
//   const [heardText, setHeardText] = useState("");

//   const { transcript, isListening } = useMic();

//   /* ---------------- SPEAK ---------------- */
//   const speak = (msg) => {
//     if (!window.speechSynthesis) return;
//     window.speechSynthesis.cancel();
//     const u = new SpeechSynthesisUtterance(msg);
//     u.lang = "en-US";
//     window.speechSynthesis.speak(u);
//   };

//   /* ---------------- NUMBER HELPER ---------------- */
//   const getNumberFromText = (text) => {
//     const map = {
//       one: 1, two: 2, three: 3, four: 4, five: 5,
//       six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
//       to: 2, too: 2
//     };

//     for (const word in map) {
//       if (text.includes(word)) return map[word];
//     }

//     const digit = parseInt(text.match(/\d+/)?.[0] || "1", 10);
//     return digit;
//   };

//   /* ---------------- HANDLE VOICE COMMAND ---------------- */
//   useEffect(() => {
//     if (!transcript) return;

//     const text = transcript.toLowerCase().trim();
//     setHeardText(text);

//     /* ADDRESS */
//     if (text.startsWith("address ")) {
//       const addr = text.replace("address", "").trim();
//       if (addr.length > 3) {
//         setAddress(addr);
//         speak("Address added");
//       } else {
//         speak("Please say full address");
//       }
//       return;
//     }

//     if (text.includes("clear address")) {
//       setAddress("");
//       speak("Address cleared");
//       return;
//     }

//     /* ADD QUANTITY */
//     if (text.startsWith("add") && !text.includes("cart")) {
//       const num = getNumberFromText(text);
//       setQty(q => {
//         const newQty = q + num;
//         speak(`Quantity ${newQty}`);
//         return newQty;
//       });
//       return;
//     }

//     /* REMOVE QUANTITY */
//     if (
//       text.startsWith("remove") ||
//       text.startsWith("minus") ||
//       text.startsWith("reduce")
//     ) {
//       const num = getNumberFromText(text);
//       setQty(q => {
//         const newQty = Math.max(1, q - num);
//         speak(`Quantity ${newQty}`);
//         return newQty;
//       });
//       return;
//     }

//     /* ADD TO CART */
//     if (text.includes("cart")) {
//       if (!address) {
//         speak("Please add delivery address first");
//         return;
//       }

//       speak("Item added to cart");

//       addToCart({ ...cake, qty, address });

//       setTimeout(() => {
//         navigate("/cart");
//       }, 600);

//       return;
//     }

//   }, [transcript]);

//   if (!cake) return <h2>Not Found</h2>;

//   return (
//     <div className="details fade-in">
//       <img src={cake.image} alt={cake.name} className="details-img" />

//       <div className="details-info">
//         <h1>{cake.name}</h1>

//         <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
//           <button
//             className="cart-btn"
//             onClick={() => setQty(q => Math.max(1, q - 1))}
//           >
//             −
//           </button>

//           <div style={{ fontSize: 24 }}>Qty: {qty}</div>

//           <button
//             className="cart-btn"
//             onClick={() => setQty(q => q + 1)}
//           >
//             +
//           </button>
//         </div>

//         <div style={{ marginTop: 20 }}>
//           <label><b>Delivery Address</b></label>
//           <textarea
//             value={address}
//             onChange={e => setAddress(e.target.value)}
//             placeholder="Say: address flat 12 sector 9 pune"
//             rows={3}
//             style={{
//               width: "100%",
//               marginTop: 8,
//               padding: 12,
//               borderRadius: 10,
//               border: "1px solid #ccc"
//             }}
//           />
//         </div>

//         {heardText && (
//           <div style={{ marginTop: 10, color: "#555" }}>
//             🎧 Heard: <b>{heardText}</b>
//           </div>
//         )}

//         <button
//           className="cart-btn"
//           style={{ marginTop: 20 }}
//           onClick={() => {
//             if (!address) {
//               speak("Please add delivery address first");
//               return;
//             }
//             addToCart({ ...cake, qty, address });
//             navigate("/cart");
//           }}
//         >
//           🛒 Add {qty} to Cart
//         </button>

//         {isListening && (
//           <div style={{ marginTop: 10, color: "#2ecc71" }}>
//             🎤 Voice Active...
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }










































import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useMic } from "../contexts/MicContext";
import cakes from "../Data/Cakes";
import { addToCart } from "../Data/cartStore";
import "../styles/details.css";

export default function CakeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const cake = cakes.find(c => c.id === id);

  const [qty, setQty] = useState(1);
  const [address, setAddress] = useState("");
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

  /* ---------------- NUMBER HELPER ---------------- */
  const getNumberFromText = (text) => {
    const map = {
      one: 1, two: 2, three: 3, four: 4, five: 5,
      six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
      to: 2, too: 2
    };

    for (const word in map) {
      if (text.includes(word)) return map[word];
    }

    const digit = parseInt(text.match(/\d+/)?.[0] || "1", 10);
    return digit;
  };

  /* ---------------- HANDLE VOICE ---------------- */
  useEffect(() => {
    if (!transcript) return;

    const text = transcript.toLowerCase().trim();
    setHeardText(text);

    if (text.startsWith("address ")) {
      const addr = text.replace("address", "").trim();
      if (addr.length > 3) {
        setAddress(addr);
        speak("Address added");
      } else {
        speak("Please say full address");
      }
      return;
    }

    if (text.includes("clear address")) {
      setAddress("");
      speak("Address cleared");
      return;
    }

    if (text.startsWith("add") && !text.includes("cart")) {
      const num = getNumberFromText(text);
      setQty(q => {
        const newQty = q + num;
        speak(`Quantity ${newQty}`);
        return newQty;
      });
      return;
    }

    if (
      text.startsWith("remove") ||
      text.startsWith("minus") ||
      text.startsWith("reduce")
    ) {
      const num = getNumberFromText(text);
      setQty(q => {
        const newQty = Math.max(1, q - num);
        speak(`Quantity ${newQty}`);
        return newQty;
      });
      return;
    }

    if (text.includes("cart")) {
      if (!address) {
        speak("Please add delivery address first");
        return;
      }

      speak("Item added to cart");
      addToCart({ ...cake, qty, address });

      setTimeout(() => navigate("/cart"), 600);
      return;
    }

  }, [transcript]);

  if (!cake) return <h2>Not Found</h2>;

  return (
    <div className="details-wrapper">

      <div className="details-card">

        {/* IMAGE */}
        <div className="image-section">
          <img src={cake.image} alt={cake.name} />
        </div>

        {/* INFO */}
        <div className="info-section">
          <h1>{cake.name}</h1>
          <div className="price">₹ {cake.price}</div>

          {/* Quantity */}
          <div className="qty-box">
            <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
            <span>{qty}</span>
            <button onClick={() => setQty(q => q + 1)}>+</button>
          </div>

          {/* Address */}
          <div className="address-box">
            <label>Delivery Address</label>
            <textarea
              value={address}
              onChange={e => setAddress(e.target.value)}
              placeholder="Say: address flat 12 sector 9 pune"
              rows={3}
            />
          </div>

          {/* Heard */}
          {heardText && (
            <div className="heard">
              🎧 Heard: <b>{heardText}</b>
            </div>
          )}

          {/* Add to Cart */}
          <button
            className="add-cart-btn"
            onClick={() => {
              if (!address) {
                speak("Please add delivery address first");
                return;
              }
              addToCart({ ...cake, qty, address });
              navigate("/cart");
            }}
          >
            🛒 Add {qty} to Cart
          </button>

          {isListening && (
            <div className="voice-active">
              🎤 Voice Active
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
