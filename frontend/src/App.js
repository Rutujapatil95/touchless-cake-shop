// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { useEffect, useState } from "react";

// import Home from "./pages/Home";
// import CakeDetails from "./pages/CakeDetails";
// import Cart from "./pages/Cart";
// import Checkout from "./pages/Checkout";
// import Payment from "./pages/Payment";
// import Success from "./pages/Success";

// import VirtualCursor from "./Components/VirtualCursor";
// import GestureController from "./GestureController";

// import "./styles/shop.css";

// export default function App() {
//   const [cursor, setCursor] = useState({
//     x: null,
//     y: null,
//     click: false,
//     fingers: 0,
//   });

//   useEffect(() => {
//     const ws = new WebSocket("ws://127.0.0.1:8765");

//     ws.onmessage = e => {
//       const d = JSON.parse(e.data);
//       setCursor({
//         x: d.x != null ? d.x * window.innerWidth : null,
//         y: d.y != null ? d.y * window.innerHeight : null,
//         click: d.click,
//         fingers: d.fingers || 0,
//       });
//     };

//     return () => ws.close();
//   }, []);

//   return (
//     <BrowserRouter>
//       <GestureController {...cursor} />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/cake/:id" element={<CakeDetails cursor={cursor} />} />
//         <Route path="/cart" element={<Cart />} />
//         <Route path="/checkout" element={<Checkout cursor={cursor} />} />
//         <Route path="/payment" element={<Payment cursor={cursor} />} />
//         <Route path="/success" element={<Success cursor={cursor} />} />
//       </Routes>

//       <VirtualCursor x={cursor.x} y={cursor.y} />
//     </BrowserRouter>
//   );
// }

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Home from "./pages/Home";
import CakeDetails from "./pages/CakeDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import Success from "./pages/Success";
import SearchResults from "./pages/SearchResults";

import VirtualCursor from "./Components/VirtualCursor";
import GestureController from "./GestureController";

import { MicProvider } from "./contexts/MicContext"; // ✅ ADD THIS

import "./styles/shop.css";

export default function App() {
  const [cursor, setCursor] = useState({
    x: null,
    y: null,
    click: false,
    fingers: 0,
  });

  useEffect(() => {
    const ws = new WebSocket("ws://127.0.0.1:8765");

    ws.onmessage = (e) => {
      const d = JSON.parse(e.data);
      setCursor({
        x: d.x != null ? d.x * window.innerWidth : null,
        y: d.y != null ? d.y * window.innerHeight : null,
        click: d.click,
        fingers: d.fingers || 0,
      });
    };

    return () => ws.close();
  }, []);

  return (
    <BrowserRouter>
      <MicProvider>
        {" "}
        {/* ✅ WRAP EVERYTHING EXCEPT ROUTER */}
        <GestureController {...cursor} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search-results" element={<SearchResults />} />
          <Route path="/cake/:id" element={<CakeDetails cursor={cursor} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout cursor={cursor} />} />
          <Route path="/payment" element={<Payment cursor={cursor} />} />
          <Route path="/success" element={<Success cursor={cursor} />} />
        </Routes>
        <VirtualCursor x={cursor.x} y={cursor.y} />
      </MicProvider>
    </BrowserRouter>
  );
}
