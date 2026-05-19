import { useState, useEffect } from 'react'
import './App.css'

const SHEET_URL = "https://script.google.com/macros/s/AKfycbzoEyzclWvGQ9f2n0_iLX0-emN8E9MXsexqrErn6GfRuvo9T3uXwD1s0JNyXPXByce89A/exec"

function App() {
  const [flashcards, setFlashcards] = useState([]);
  const [current, setCurrent] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    fetch(SHEET_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!data.cards) throw new Error("No 'cards' field in response");
        const formatted = data.cards.map((row, index) => ({
          id: row.id || `card-${index + 1}`,
          front: row.front,
          back: row.back,
        }));
        setFlashcards(formatted);
      })
      .catch((err) => console.error("Error fetching flashcards:", err));
  }, []);

  const card = flashcards[current];

  const next = () => {
    setShowAnswer(false);
    setCurrent((prev) => (prev + 1) % flashcards.length);
  };

  const previous = () => {
    setShowAnswer(false);
    setCurrent((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md">

        {/* Header */}
        <h1 className="text-3xl font-bold text-center text-white mb-10 tracking-tight">
          🃏 Flashcard App
        </h1>

        {card ? (
          <>
            {/* Card */}
            <div
              onClick={() => setShowAnswer((prev) => !prev)}
              className="relative bg-slate-800 border border-slate-700 rounded-3xl p-10
                         min-h-56 flex flex-col items-center justify-center text-center
                         cursor-pointer hover:border-violet-500 hover:shadow-[0_0_30px_rgba(139,92,246,0.2)]
                         transition-all duration-300 select-none mb-4"
            >
              {/* Flip label */}
              <span className="absolute top-4 right-5 text-xs text-slate-500 uppercase tracking-widest">
                {showAnswer ? "Answer" : "Question"}
              </span>

              <p className="text-xl font-medium text-slate-100 leading-relaxed">
                {showAnswer ? card.back : card.front}
              </p>

              <span className="mt-6 text-xs text-violet-400 font-semibold uppercase tracking-widest">
                {showAnswer ? "↑ hide answer" : "↓ tap to reveal"}
              </span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-slate-700 rounded-full h-1.5 mb-2">
              <div
                className="bg-violet-500 h-1.5 rounded-full transition-all duration-300"
                style={{ width: `${((current + 1) / flashcards.length) * 100}%` }}
              />
            </div>
            <p className="text-center text-xs text-slate-500 mb-8">
              {current + 1} / {flashcards.length}
            </p>

            {/* Navigation buttons */}
            <div className="flex gap-3">
              <button
                onClick={previous}
                className="flex-1 py-3.5 rounded-2xl bg-slate-800 border border-slate-700 text-slate-300
                           font-semibold hover:border-violet-500 hover:text-violet-400
                           active:scale-95 transition-all duration-150"
              >
                ← Prev
              </button>
              <button
                onClick={next}
                className="flex-1 py-3.5 rounded-2xl bg-violet-600 text-white
                           font-semibold hover:bg-violet-500
                           active:scale-95 transition-all duration-150"
              >
                Next →
              </button>
            </div>
          </>
        ) : (
          <div className="bg-slate-800 border border-slate-700 rounded-3xl p-12 text-center">
            <p className="text-slate-400 animate-pulse">Loading flashcards...</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default App