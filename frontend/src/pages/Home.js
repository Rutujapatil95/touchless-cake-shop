// import { useEffect, useState, useMemo } from "react";
// import { useNavigate } from "react-router-dom";
// import { useMic } from "../contexts/MicContext";
// import cakes from "../Data/Cakes";
// import CakeCard from "../Components/CakeCard";
// import VirtualCursor from "../Components/VirtualCursor";

// export default function Home() {
//   const navigate = useNavigate();

//   /* ---------------- CURSOR ---------------- */
//   const [cursor, setCursor] = useState({ x: null, y: null, click: false });

//   /* ---------------- VOICE (Global Context) ---------------- */
//   const { start, stop, isListening, transcript } = useMic();

//   /* ---------------- FILTERED CAKES STATE ---------------- */
//   const [filteredCakes, setFilteredCakes] = useState(cakes);

//   /* ---------------- SPEAK FUNCTION ---------------- */
//   const speak = (msg) => {
//     if (!window.speechSynthesis) return;

//     window.speechSynthesis.cancel();
//     const u = new SpeechSynthesisUtterance(msg);
//     u.lang = "en-US";
//     window.speechSynthesis.speak(u);
//   };

//   /* ---------------- GESTURE SOCKET ---------------- */
//   useEffect(() => {
//     const ws = new WebSocket("ws://127.0.0.1:8765");

//     ws.onmessage = (e) => {
//       const d = JSON.parse(e.data);
//       setCursor({
//         x: d.x != null ? d.x * window.innerWidth : null,
//         y: d.y != null ? d.y * window.innerHeight : null,
//         click: d.click,
//       });
//     };

//     return () => ws.close();
//   }, []);

//   /* ---------------- VOICE COMMAND HANDLER ---------------- */
//   useEffect(() => {
//     if (!transcript) return;

//     const text = transcript.toLowerCase().trim();
//     console.log("Voice Command:", text);

//     /* ================= HELP ================= */
//     if (
//       text.includes("help") ||
//       text.includes("suggest") ||
//       text.includes("recommend") ||
//       text.includes("choose")
//     ) {
//       speak(
//         "You can say show all cakes, chocolate cake, cheap cake, premium cake, best cake for birthday, or anniversary.",
//       );
//       return;
//     }

//     /* ================= SHOW ALL ================= */
//     if (
//       text.includes("show all") ||
//       text.includes("list cakes") ||
//       text.includes("all cakes")
//     ) {
//       speak("Showing all available cakes.");
//       setFilteredCakes(cakes);
//       return;
//     }

//     /* ================= CHEAP CAKE ================= */
//     if (text.includes("cheap") || text.includes("budget")) {
//       const cheapCake = [...cakes].sort((a, b) => a.price - b.price)[0];
//       speak("Here is the cheapest cake available.");
//       setFilteredCakes([cheapCake]);
//       return;
//     }

//     /* ================= PREMIUM CAKE ================= */
//     if (text.includes("premium") || text.includes("best quality")) {
//       const premiumCake = [...cakes].sort((a, b) => b.price - a.price)[0];
//       speak("Here is the premium cake.");
//       setFilteredCakes([premiumCake]);
//       return;
//     }

//     /* ================= BEST CAKE ================= */
//     if (text.includes("best cake")) {
//       const bestCake = [...cakes].sort((a, b) => b.rating - a.rating)[0];
//       speak("This is our best rated cake.");
//       setFilteredCakes([bestCake]);
//       return;
//     }

//     /* ================= BIRTHDAY ================= */
//     if (text.includes("birthday")) {
//       const birthdayCakes = cakes.filter((c) =>
//         c.category?.toLowerCase().includes("birthday"),
//       );

//       if (birthdayCakes.length > 0) {
//         speak("Here are the best birthday cakes.");
//         setFilteredCakes(birthdayCakes);
//       } else {
//         speak("Showing popular cakes for birthday.");
//         setFilteredCakes(cakes.slice(0, 3));
//       }
//       return;
//     }

//     /* ================= ANNIVERSARY ================= */
//     if (text.includes("anniversary")) {
//       const anniversaryCakes = cakes.filter((c) =>
//         c.category?.toLowerCase().includes("anniversary"),
//       );

//       if (anniversaryCakes.length > 0) {
//         speak("Here are anniversary special cakes.");
//         setFilteredCakes(anniversaryCakes);
//       } else {
//         speak("Showing premium cakes for anniversary.");
//         setFilteredCakes(
//           [...cakes].sort((a, b) => b.price - a.price).slice(0, 3),
//         );
//       }
//       return;
//     }

//     /* ================= SURPRISE ================= */
//     if (text.includes("surprise")) {
//       const randomCake = cakes[Math.floor(Math.random() * cakes.length)];
//       speak("Here is a surprise cake for you.");
//       setFilteredCakes([randomCake]);
//       return;
//     }

//     /* ================= SPECIFIC NAME MATCH ================= */
//     const specificCake = cakes.find((c) => text.includes(c.name.toLowerCase()));

//     if (specificCake) {
//       speak(`Opening ${specificCake.name}`);
//       navigate(`/cake/${specificCake.id}`);
//       return;
//     }
//   }, [transcript, navigate]);

//   return (
//     <div className="page">
//       <h1>🍰 Smart Cake Shop</h1>

//       {/* START / STOP BUTTON */}
//       <div style={{ marginBottom: 20 }}>
//         {!isListening ? (
//           <button onClick={start} style={buttonStyle}>
//             ▶ Start Voice
//           </button>
//         ) : (
//           <button
//             onClick={stop}
//             style={{ ...buttonStyle, background: "#e74c3c" }}
//           >
//             ■ Stop Voice
//           </button>
//         )}
//       </div>

//       {/* STATUS */}
//       {isListening && <p style={{ color: "green" }}>🎤 Assistant Active</p>}

//       {transcript && (
//         <p>
//           🎧 Heard: <b>{transcript}</b>
//         </p>
//       )}

//       {/* CAKE GRID */}
//       <div className="cake-grid">
//         {filteredCakes.map((c) => (
//           <CakeCard key={c.id} cake={c} cursor={cursor} />
//         ))}
//       </div>

//       {/* VIRTUAL CURSOR */}
//       <VirtualCursor x={cursor.x} y={cursor.y} />
//     </div>
//   );
// }

// const buttonStyle = {
//   padding: "12px 22px",
//   borderRadius: "30px",
//   border: "none",
//   background: "#ff9800",
//   color: "white",
//   fontWeight: "bold",
//   cursor: "pointer",
//   fontSize: "16px",
// };








































import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMic } from "../contexts/MicContext";
import cakes from "../Data/Cakes";
import CakeCard from "../Components/CakeCard";
import VirtualCursor from "../Components/VirtualCursor";
import "../styles/home.css";

export default function Home() {
  const navigate = useNavigate();
  const [cursor, setCursor] = useState({ x: null, y: null, click: false });
  const { start, stop, isListening, transcript } = useMic();
  const [filteredCakes, setFilteredCakes] = useState(cakes);

  const speak = (msg) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(msg);
    u.lang = "en-US";
    window.speechSynthesis.speak(u);
  };

  /* ---------------- GESTURE SOCKET ---------------- */
  useEffect(() => {
    const ws = new WebSocket("ws://127.0.0.1:8765");

    ws.onmessage = (e) => {
      const d = JSON.parse(e.data);
      setCursor({
        x: d.x != null ? d.x * window.innerWidth : null,
        y: d.y != null ? d.y * window.innerHeight : null,
        click: d.click,
      });
    };

    return () => ws.close();
  }, []);

  /* ---------------- VOICE COMMAND HANDLER ---------------- */
  useEffect(() => {
    if (!transcript) return;
    const text = transcript.toLowerCase().trim();

    if (text.includes("help")) {
      speak(
        "You can say show all cakes, chocolate cake, cheap cake, premium cake, best cake for birthday, or anniversary."
      );
      return;
    }

    if (text.includes("show all")) {
      speak("Showing all available cakes.");
      setFilteredCakes(cakes);
      return;
    }

    if (text.includes("cheap")) {
      const cheapCake = [...cakes].sort((a, b) => a.price - b.price)[0];
      speak("Here is the cheapest cake available.");
      setFilteredCakes([cheapCake]);
      return;
    }

    if (text.includes("premium")) {
      const premiumCake = [...cakes].sort((a, b) => b.price - a.price)[0];
      speak("Here is the premium cake.");
      setFilteredCakes([premiumCake]);
      return;
    }

    if (text.includes("birthday")) {
      const birthdayCakes = cakes.filter(c =>
        c.category?.toLowerCase().includes("birthday")
      );
      setFilteredCakes(birthdayCakes.length ? birthdayCakes : cakes.slice(0, 3));
      speak("Here are birthday special cakes.");
      return;
    }

    const specificCake = cakes.find(c =>
      text.includes(c.name.toLowerCase())
    );

    if (specificCake) {
      speak(`Opening ${specificCake.name}`);
      navigate(`/cake/${specificCake.id}`);
      return;
    }

  }, [transcript, navigate]);

  return (
    <div className="home-wrapper">

      {/* HERO HEADER */}
      <div className="hero-section">
        <h1>🍰 Smart Cake Shop</h1>
        <p>AI Powered Voice Cake Assistant</p>
      </div>

      {/* VOICE CONTROL CARD */}
      <div className="assistant-card">
        {!isListening ? (
          <button onClick={start} className="voice-btn start">
            ▶ Start Assistant
          </button>
        ) : (
          <button onClick={stop} className="voice-btn stop">
            ■ Stop Assistant
          </button>
        )}

        {isListening && (
          <div className="status active">
            🎤 Assistant Listening...
          </div>
        )}

        {transcript && (
          <div className="transcript-box">
            <span>🎧 Heard:</span> {transcript}
          </div>
        )}
      </div>

      {/* CAKE GRID */}
      <div className="cake-grid">
        {filteredCakes.map((c) => (
          <CakeCard key={c.id} cake={c} cursor={cursor} />
        ))}
      </div>

      <VirtualCursor x={cursor.x} y={cursor.y} />
    </div>
  );
}
