import React, { createContext, useContext, useEffect, useState } from "react";
import Mic from "../services/MicService";
import { useNavigate } from "react-router-dom";
import cakes from "../Data/Cakes";

const MicContext = createContext(null);

// Helper function to find cakes by flavor
function findCakesByFlavor(text) {
  const flavorMap = {
    chocolate: "Chocolate",
    butterscotch: "Butterscotch",
    "black forest": "Black Forest",
    pineapple: "Pineapple",
  };

  for (const [keyword, flavor] of Object.entries(flavorMap)) {
    if (text.includes(keyword)) {
      const matching = cakes.filter((c) => c.flavour === flavor);
      if (matching.length > 0) {
        return { flavor, cakes: matching };
      }
    }
  }
  return null;
}

export function MicProvider({ children }) {
  const navigate = useNavigate();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [searchResults, setSearchResults] = useState(null);

  useEffect(() => {
    Mic.onResult((text) => {
      setTranscript(text);
      const t = text.toLowerCase();

      // Navigation commands
      if (t.includes("home")) return navigate("/");
      if (t.includes("cart")) return navigate("/cart");
      if (t.includes("checkout")) return navigate("/checkout");
      if (t.includes("payment")) return navigate("/payment");
      if (t.includes("success")) return navigate("/success");

      // Cake search
      if (
        t.includes("open") ||
        t.includes("show") ||
        t.includes("want") ||
        t.includes("like")
      ) {
        const result = findCakesByFlavor(t);
        if (result) {
          setSearchResults(result);
          navigate("/search-results");
        }
      }
    });

    Mic.onError((e) => console.warn("Mic error", e));
    Mic.onState((s) => setIsListening(Boolean(s)));

    return () => {
      Mic.onResult(() => {});
      Mic.onError(() => {});
      Mic.onState(() => {});
    };
  }, [navigate]);

  const start = () => {
    Mic._autoRestart = true;
    Mic.start();
  };

  const stop = () => Mic.stop();

  return (
    <MicContext.Provider
      value={{
        start,
        stop,
        isListening,
        transcript,
        searchResults,
        setSearchResults,
      }}
    >
      {children}
    </MicContext.Provider>
  );
}

export function useMic() {
  const ctx = useContext(MicContext);
  if (!ctx) throw new Error("useMic must be used within MicProvider");
  return ctx;
}
