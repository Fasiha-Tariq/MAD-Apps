import { useState, useEffect } from "react";

export const useRandomQuote = () => {
  const [quote, setQuote] = useState("Stay motivated 💪");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const res = await fetch("https://dummyjson.com/quotes/random");
        const json = await res.json();
        setQuote(json.quote || "Stay motivated 💪"); // fallback
      } catch (err) {
        console.log("Quote fetch failed:", err);
        setQuote("Stay motivated 💪");
      } finally {
        setLoading(false);
      }
    };
    fetchQuote();
  }, []);

  return { quote, loading };
};