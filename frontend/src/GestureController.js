import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import BackArrow from "./Components/BackArrow";

export default function GestureController({ x, y, click }) {
  const navigate = useNavigate();
  const location = useLocation();

  const lastY = useRef(null);
  const lastX = useRef(null);

  const navLocked = useRef(false);
  const clickLocked = useRef(false);
  const edgeStart = useRef(null);

  const [showBack, setShowBack] = useState(false);

  useEffect(() => {
    if (x == null || y == null) return;

    /* ================== SCROLL ================== */
    if (lastY.current !== null) {
      const dy = y - lastY.current;

      // ignore tiny jitter
      if (Math.abs(dy) > 4) {
        window.scrollBy({
          top: dy * 2.5,
          behavior: "auto", 
        });
      }
    }
    lastY.current = y;

    /* ================== BACK (LEFT EDGE HOLD) ================== */
    const atLeftEdge = x < 30;
    setShowBack(atLeftEdge && location.pathname !== "/");

    if (atLeftEdge && !edgeStart.current) {
      edgeStart.current = Date.now();
    }

    if (!atLeftEdge) {
      edgeStart.current = null;
      navLocked.current = false;
    }

    if (
      atLeftEdge &&
      edgeStart.current &&
      !navLocked.current &&
      Date.now() - edgeStart.current > 600
    ) {
      navLocked.current = true;

      if (window.history.length > 1) {
        navigate(-1);
      } else {
        navigate("/");
      }
    }

    /* ================== CLICK (PINCH) ================== */
    if (click && !clickLocked.current) {
      clickLocked.current = true;

      let el = document.elementFromPoint(x, y);

      // 🔥 walk up DOM to find clickable
      while (el && el !== document.body) {
        if (
          el.tagName === "BUTTON" ||
          el.tagName === "A" ||
          el.onclick ||
          el.getAttribute?.("role") === "button"
        ) {
          console.log("✅ Gesture clicked:", el);
          el.click();
          break;
        }
        el = el.parentElement;
      }

      // release click lock
      setTimeout(() => {
        clickLocked.current = false;
      }, 500);
    }

    lastX.current = x;
  }, [x, y, click, navigate, location.pathname]);

  return <BackArrow visible={showBack} side="left" />;
}
