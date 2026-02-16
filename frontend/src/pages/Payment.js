// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useMic } from "../contexts/MicContext";

// export default function Payment() {
//   const navigate = useNavigate();

//   const [heard, setHeard] = useState("");
//   const [upiId, setUpiId] = useState("");

//   const { transcript, isListening } = useMic();

//   /* ---------------- SPEAK ---------------- */
//   const speak = (msg) => {
//     window.speechSynthesis.cancel();
//     const u = new SpeechSynthesisUtterance(msg);
//     u.lang = "en-US";
//     window.speechSynthesis.speak(u);
//   };

//   /* ---------------- RAZORPAY FUNCTION ---------------- */
//   const payWithRazorpay = (upiValue = "") => {
//     const options = {
//       key: "rzp_test_SGKohSH35PeVvd",
//       amount: 529 * 100,
//       currency: "INR",
//       name: "Yalgud Store",
//       description: "Cake Payment",

//       handler: function (response) {
//         alert(
//           "Payment Successful ✅\nPayment ID: " + response.razorpay_payment_id,
//         );
//         navigate("/success");
//       },

//       prefill: {
//         name: "Customer",
//         email: "customer@email.com",
//         contact: "9999999999",
//       },

//       method: {
//         upi: true,
//         card: true,
//         netbanking: true,
//         wallet: true,
//       },

//       theme: {
//         color: "#2ecc71",
//       },
//     };

//     const rzp = new window.Razorpay(options);
//     rzp.open();
//   };

//   /* ---------------- VOICE COMMAND HANDLER ---------------- */
//   useEffect(() => {
//     if (!transcript) return;

//     const text = transcript.toLowerCase().trim();
//     setHeard(text);

//     console.log("🎤 PAYMENT HEARD:", text);

//     // Detect UPI ID spoken
//     if (text.includes("@")) {
//       setUpiId(text);
//       speak("UPI ID captured. Opening payment.");
//       payWithRazorpay(text);
//       return;
//     }

//     if (text.includes("upi")) {
//       speak("Please say your UPI ID");
//       return;
//     }

//     if (text.includes("online") || text.includes("razorpay")) {
//       speak("Opening Razorpay payment");
//       payWithRazorpay();
//       return;
//     }

//     if (text.includes("cash")) {
//       speak("Cash on delivery selected");
//       navigate("/success");
//       return;
//     }
//   }, [transcript]);

//   return (
//     <div className="page center">
//       <h2>💰 Payment</h2>

//       <p>
//         Total Amount: <b>₹ 529</b>
//       </p>

//       {isListening && (
//         <div style={{ marginBottom: 10, color: "#2ecc71" }}>
//           🎤 Voice Active...
//         </div>
//       )}

//       {heard && (
//         <p>
//           🎧 Heard: <b>{heard}</b>
//         </p>
//       )}

//       {/* UPI INPUT FIELD */}
//       <div style={{ marginTop: 20 }}>
//         <input
//           type="text"
//           placeholder="Enter UPI ID (example@oksbi)"
//           value={upiId}
//           onChange={(e) => setUpiId(e.target.value)}
//           style={{
//             padding: "10px",
//             width: "250px",
//             borderRadius: "6px",
//             border: "1px solid #ccc",
//           }}
//         />
//       </div>

//       <div className="payment-box" style={{ marginTop: 20 }}>
//         <button onClick={() => navigate("/success")}>
//           💵 Cash on Delivery
//         </button>

//         <button onClick={() => payWithRazorpay(upiId)}>
//           💳 Pay Online (Razorpay)
//         </button>
//       </div>
//     </div>
//   );
// }











import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMic } from "../contexts/MicContext";
import "../styles/payment.css";

export default function Payment() {
  const navigate = useNavigate();

  const [heard, setHeard] = useState("");
  const [upiId, setUpiId] = useState("");

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const { transcript, isListening } = useMic();

  /* ---------------- SPEAK ---------------- */
  const speak = (msg) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(msg);
    u.lang = "en-US";
    window.speechSynthesis.speak(u);
  };

  /* ---------------- RAZORPAY ---------------- */
  const payWithRazorpay = (upiValue = "") => {
    const options = {
      key: "rzp_test_SGKohSH35PeVvd",
      amount: 529 * 100,
      currency: "INR",
      name: "Yalgud Store",
      description: "Cake Payment",

      handler: function (response) {
        alert(
          "Payment Successful ✅\nPayment ID: " + response.razorpay_payment_id,
        );
        navigate("/success");
      },

      prefill: {
        name: "Customer",
        email: "customer@email.com",
        contact: "9999999999",
      },

      method: {
        upi: true,
        card: true,
        netbanking: true,
        wallet: true,
      },

      theme: {
        color: "#ff5722",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  /* ---------------- VOICE ---------------- */
  useEffect(() => {
    if (!transcript) return;

    const text = transcript.toLowerCase().trim();

    // Prevent duplicate trigger
    if (text === heard) return;

    setHeard(text);

    if (text.includes("@")) {
      setUpiId(text);
      speak("UPI ID captured. Opening payment.");
      payWithRazorpay(text);
      return;
    }

    if (text.includes("upi")) {
      speak("Please say your UPI ID");
      return;
    }

    if (text.includes("card")) {
      speak("Please enter card details and click pay");
      return;
    }

    if (text.includes("online") || text.includes("razorpay")) {
      speak("Opening Razorpay payment");
      payWithRazorpay();
      return;
    }

    if (text.includes("cash")) {
      speak("Cash on delivery selected");
      navigate("/success");
      return;
    }
  }, [transcript]);

  return (
    <div className="payment-wrapper">
      <div className="payment-card">
        <h2>💰 Payment</h2>

        <div className="amount-box">
          <span>Total Amount</span>
          <h3>₹ 529</h3>
        </div>

        {isListening && <div className="voice-active">🎤 Voice Active...</div>}

        {heard && (
          <div className="heard">
            🎧 Heard: <b>{heard}</b>
          </div>
        )}

        {/* UPI SECTION */}
        <div className="section">
          <h4>🔵 UPI Payment</h4>
          <input
            type="text"
            placeholder="Enter UPI ID (example@oksbi)"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
          />
          <button onClick={() => payWithRazorpay(upiId)}>Pay via UPI</button>
        </div>

        {/* CARD SECTION */}
      {/* CARD SECTION */}
<div className="section">
  <h4>💳 Debit / Credit Card</h4>

  <input
    type="text"
    placeholder="Card Number"
    value={cardNumber}
    onChange={(e) => setCardNumber(e.target.value)}
    maxLength={16}
    autoComplete="off"
  />

  <div className="card-row">
    <input
      type="text"
      placeholder="MM/YY"
      value={expiry}
      onChange={(e) => setExpiry(e.target.value)}
      maxLength={5}
      autoComplete="off"
    />

    <input
      type="password"
      placeholder="CVV"
      value={cvv}
      onChange={(e) => setCvv(e.target.value)}
      maxLength={3}
      autoComplete="new-password"
    />
  </div>

  <button onClick={() => payWithRazorpay()}>
    Pay with Card
  </button>
</div>


        {/* COD */}
        <div className="section">
          <button className="cod-btn" onClick={() => navigate("/success")}>
            💵 Cash on Delivery
          </button>
        </div>
      </div>
    </div>
  );
}
