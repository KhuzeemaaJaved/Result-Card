import { useState, useEffect } from "react";

const paragraphs = [
  {
    id: 1,
    title: "The History of the Internet",
    original: "The internett was invented in the late 1960s by the United States Departement of Defense. It was originally called ARPANET, which stood for Advanced Research Projects Agancy Network. The goal was to created a communications system that could survived a nuclear attack by routing informations through multiple pathways. Over the decaides, this network growed into the global internet we uses today, connecting billions of peoples and devices across the world.",
    corrections: [
      { wrong: "internett", right: "internet" },
      { wrong: "Departement", right: "Department" },
      { wrong: "Agancy", right: "Agency" },
      { wrong: "created", right: "create" },
      { wrong: "survived", right: "survive" },
      { wrong: "informations", right: "information" },
      { wrong: "decaides", right: "decades" },
      { wrong: "growed", right: "grew" },
      { wrong: "uses", right: "use" },
      { wrong: "peoples", right: "people" },
    ]
  },
  {
    id: 2,
    title: "The Life of Bees",
    original: "Bees is one of the most importent insects on Earth, playing a cruicial role in pollenating plants that produces the food we eat. A single bee colony can contains up to 60,000 individual bees, each with their own specific job to performing. The queen bee is responsable for laying eggs, while worker bees collects nectar and built the honeycomb. Without bees, many of the fruits and vegetable we rely on would simply dissapear from our diet.",
    corrections: [
      { wrong: "is", right: "are" },
      { wrong: "importent", right: "important" },
      { wrong: "cruicial", right: "crucial" },
      { wrong: "pollenating", right: "pollinating" },
      { wrong: "produces", right: "produce" },
      { wrong: "contains", right: "contain" },
      { wrong: "performing", right: "perform" },
      { wrong: "responsable", right: "responsible" },
      { wrong: "collects", right: "collect" },
      { wrong: "built", right: "build" },
      { wrong: "vegetable", right: "vegetables" },
      { wrong: "dissapear", right: "disappear" },
    ]
  },
  {
    id: 3,
    title: "The Art of Cooking",
    original: "Cooking is both a science and a art that have been praticed by humans for thousends of years. The discovery of fire allowed early humans to transforming raw ingrediants into more digestible and flavorfull meals. Today, profesional chefs studys culinary techniques from around the world, combining diferent flavors and textures to creates dishes that are both nourishing and beatiful. Learning to cook at home can also improvs your health, as home-cooked meals tends to contain less sodium and preservatives then processed foods.",
    corrections: [
      { wrong: "a art", right: "an art" },
      { wrong: "have", right: "has" },
      { wrong: "praticed", right: "practiced" },
      { wrong: "thousends", right: "thousands" },
      { wrong: "transforming", right: "transform" },
      { wrong: "ingrediants", right: "ingredients" },
      { wrong: "flavorfull", right: "flavorful" },
      { wrong: "profesional", right: "professional" },
      { wrong: "studys", right: "study" },
      { wrong: "diferent", right: "different" },
      { wrong: "creates", right: "create" },
      { wrong: "beatiful", right: "beautiful" },
      { wrong: "improvs", right: "improve" },
      { wrong: "tends", right: "tend" },
      { wrong: "then", right: "than" },
    ]
  }
];

function highlight(text, corrections, found, selected) {
  let parts = [];
  let remaining = text;
  let allErrors = corrections.map(c => c.wrong);

  // Build a regex that matches any error
  const escaped = allErrors.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join("|")})`, "g");

  let lastIndex = 0;
  let match;
  let idx = 0;
  const re = new RegExp(`(${escaped.join("|")})`, "g");
  const result = [];
  let keyIdx = 0;

  while ((match = re.exec(text)) !== null) {
    if (match.index > lastIndex) {
      result.push(<span key={keyIdx++}>{text.slice(lastIndex, match.index)}</span>);
    }
    const word = match[0];
    const correction = corrections.find(c => c.wrong === word);
    const isFound = found.includes(word);
    const isSelected = selected === word;

    result.push(
      <span
        key={keyIdx++}
        className={`error-word ${isFound ? "found" : ""} ${isSelected ? "selected" : ""}`}
        data-word={word}
        data-correct={correction?.right}
      >
        {isFound ? correction?.right : word}
      </span>
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    result.push(<span key={keyIdx++}>{text.slice(lastIndex)}</span>);
  }
  return result;
}

export default function App() {
  const [activePara, setActivePara] = useState(0);
  const [found, setFound] = useState([[], [], []]);
  const [selected, setSelected] = useState(null);
  const [shake, setShake] = useState(false);
  const [celebrated, setCelebrated] = useState([false, false, false]);
  const [confettiActive, setConfettiActive] = useState(false);
  const [confettiPieces, setConfettiPieces] = useState([]);

  const para = paragraphs[activePara];
  const currentFound = found[activePara];
  const total = para.corrections.length;
  const foundCount = currentFound.length;
  const isComplete = foundCount === total;

  useEffect(() => {
    if (isComplete && !celebrated[activePara]) {
      const pieces = Array.from({ length: 40 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: ["#f6c90e", "#2ecc71", "#e74c3c", "#3498db", "#9b59b6"][Math.floor(Math.random() * 5)],
        delay: Math.random() * 0.5,
        size: 8 + Math.random() * 8,
      }));
      setConfettiPieces(pieces);
      setConfettiActive(true);
      const newCelebrated = [...celebrated];
      newCelebrated[activePara] = true;
      setCelebrated(newCelebrated);
      setTimeout(() => setConfettiActive(false), 2500);
    }
  }, [isComplete]);

  function handleWordClick(e) {
    const word = e.target.dataset.word;
    if (!word) return;
    if (currentFound.includes(word)) return;

    const correction = para.corrections.find(c => c.wrong === word);
    if (correction) {
      const newFound = [...found];
      newFound[activePara] = [...currentFound, word];
      setFound(newFound);
      setSelected(word);
      setTimeout(() => setSelected(null), 600);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 400);
    }
  }

  function handleReset() {
    const newFound = [...found];
    newFound[activePara] = [];
    setFound(newFound);
    const newCelebrated = [...celebrated];
    newCelebrated[activePara] = false;
    setCelebrated(newCelebrated);
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#faf8f3",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      padding: "0",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Source+Serif+4:ital,wght@0,300;0,400;1,300&display=swap');

        * { box-sizing: border-box; }

        body { margin: 0; }

        .error-word {
          cursor: pointer;
          background: #ffe4e4;
          color: #c0392b;
          border-bottom: 2px solid #e74c3c;
          padding: 0 2px;
          border-radius: 2px;
          transition: all 0.15s;
          font-style: italic;
        }
        .error-word:hover {
          background: #ffc5c5;
          transform: scale(1.05);
        }
        .error-word.found {
          background: #d4edda;
          color: #27ae60;
          border-bottom: 2px solid #2ecc71;
          font-style: normal;
          cursor: default;
          text-decoration: none;
        }
        .error-word.selected {
          animation: pop 0.3s ease;
        }
        @keyframes pop {
          0% { transform: scale(1); }
          50% { transform: scale(1.25); }
          100% { transform: scale(1); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-6px); }
          75% { transform: translateX(6px); }
        }
        .shake { animation: shake 0.35s ease; }

        .tab-btn {
          font-family: 'Playfair Display', serif;
          font-size: 0.9rem;
          border: none;
          background: transparent;
          cursor: pointer;
          padding: 10px 20px;
          color: #888;
          border-bottom: 3px solid transparent;
          transition: all 0.2s;
          letter-spacing: 0.03em;
        }
        .tab-btn.active {
          color: #2c2c2c;
          border-bottom: 3px solid #c0392b;
        }
        .tab-btn:hover:not(.active) { color: #555; }

        .reset-btn {
          font-family: 'Playfair Display', serif;
          font-size: 0.8rem;
          border: 1px solid #ccc;
          background: white;
          cursor: pointer;
          padding: 6px 16px;
          color: #666;
          border-radius: 4px;
          transition: all 0.2s;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .reset-btn:hover { background: #f0f0f0; color: #333; }

        .confetti-piece {
          position: fixed;
          top: -20px;
          width: 10px;
          height: 10px;
          animation: fall 2s ease-in forwards;
          pointer-events: none;
          z-index: 999;
          border-radius: 2px;
        }
        @keyframes fall {
          0% { top: -20px; opacity: 1; transform: rotate(0deg) scale(1); }
          80% { opacity: 1; }
          100% { top: 110vh; opacity: 0; transform: rotate(720deg) scale(0.5); }
        }

        .progress-bar-inner {
          height: 100%;
          background: linear-gradient(90deg, #e74c3c, #f39c12);
          border-radius: 4px;
          transition: width 0.4s cubic-bezier(0.4,0,0.2,1);
        }

        .complete-badge {
          display: inline-block;
          background: #27ae60;
          color: white;
          font-family: 'Playfair Display', serif;
          font-size: 0.75rem;
          padding: 2px 10px;
          border-radius: 12px;
          letter-spacing: 0.08em;
          margin-left: 10px;
          vertical-align: middle;
        }
      `}</style>

      {/* Confetti */}
      {confettiActive && confettiPieces.map(p => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.x}%`,
            background: p.color,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      {/* Header */}
      <div style={{
        background: "#2c2c2c",
        color: "white",
        padding: "30px 40px 20px",
        borderBottom: "4px solid #c0392b",
      }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <div style={{ fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#aaa", marginBottom: 6 }}>
            The Daily Editor
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 5vw, 3.2rem)",
            margin: 0,
            fontWeight: 900,
            letterSpacing: "-0.01em",
            lineHeight: 1.1,
          }}>
            Proofread the Press
          </h1>
          <p style={{
            fontFamily: "'Source Serif 4', serif",
            fontStyle: "italic",
            color: "#bbb",
            fontSize: "1rem",
            marginTop: 8,
            marginBottom: 0,
          }}>
            Find and click every mistake before the paper goes to print.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        background: "white",
        borderBottom: "1px solid #e0e0e0",
        padding: "0 40px",
      }}>
        <div style={{ maxWidth: 780, margin: "0 auto", display: "flex", alignItems: "center", gap: 0 }}>
          {paragraphs.map((p, i) => (
            <button
              key={p.id}
              className={`tab-btn ${activePara === i ? "active" : ""}`}
              onClick={() => setActivePara(i)}
            >
              Article {i + 1}
              {found[i].length === paragraphs[i].corrections.length && (
                <span className="complete-badge">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 780, margin: "0 auto", padding: "40px 40px 80px" }}>

        {/* Article header */}
        <div style={{ marginBottom: 28, borderBottom: "1px solid #ddd", paddingBottom: 20 }}>
          <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#999", marginBottom: 8 }}>
            Featured Article
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.9rem",
            margin: 0,
            color: "#1a1a1a",
            fontWeight: 700,
          }}>
            {para.title}
          </h2>
        </div>

        {/* Progress */}
        <div style={{ marginBottom: 28, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ flex: 1 }}>
            <div style={{
              height: 6,
              background: "#ececec",
              borderRadius: 4,
              overflow: "hidden",
            }}>
              <div
                className="progress-bar-inner"
                style={{ width: `${(foundCount / total) * 100}%` }}
              />
            </div>
          </div>
          <div style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "0.85rem",
            color: isComplete ? "#27ae60" : "#888",
            fontWeight: isComplete ? 700 : 400,
            whiteSpace: "nowrap",
          }}>
            {isComplete ? "🎉 All found!" : `${foundCount} / ${total} errors`}
          </div>
          <button className="reset-btn" onClick={handleReset}>Reset</button>
        </div>

        {/* Instruction */}
        <div style={{
          background: "#fff8e6",
          border: "1px solid #f6c90e",
          borderLeft: "4px solid #f6c90e",
          borderRadius: 4,
          padding: "10px 16px",
          marginBottom: 28,
          fontFamily: "'Source Serif 4', serif",
          fontSize: "0.85rem",
          color: "#7a6200",
        }}>
          <strong>How to play:</strong> Click on any word you think is a mistake. Correct errors turn green — wrong clicks will shake the text.
        </div>

        {/* Paragraph */}
        <div
          className={shake ? "shake" : ""}
          onClick={handleWordClick}
          style={{
            fontFamily: "'Source Serif 4', serif",
            fontSize: "1.15rem",
            lineHeight: 2,
            color: "#2c2c2c",
            background: "white",
            border: "1px solid #e8e8e8",
            borderRadius: 6,
            padding: "32px 36px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
            userSelect: "none",
            cursor: "default",
          }}
        >
          {highlight(para.original, para.corrections, currentFound, selected)}
        </div>

        {/* Remaining errors hint */}
        {!isComplete && (
          <div style={{
            marginTop: 16,
            fontFamily: "'Source Serif 4', serif",
            fontStyle: "italic",
            fontSize: "0.82rem",
            color: "#aaa",
            textAlign: "right",
          }}>
            {total - foundCount} mistake{total - foundCount !== 1 ? "s" : ""} remaining — keep looking!
          </div>
        )}

        {isComplete && (
          <div style={{
            marginTop: 24,
            background: "#f0faf4",
            border: "1px solid #a8d5b5",
            borderRadius: 6,
            padding: "20px 28px",
            textAlign: "center",
          }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", color: "#27ae60", fontWeight: 700 }}>
              Excellent Editing! ✓
            </div>
            <div style={{ fontFamily: "'Source Serif 4', serif", color: "#555", marginTop: 6, fontSize: "0.95rem" }}>
              You found all {total} mistakes in this article.
              {activePara < paragraphs.length - 1 && (
                <> <span
                  style={{ color: "#c0392b", cursor: "pointer", textDecoration: "underline" }}
                  onClick={() => setActivePara(activePara + 1)}
                >Try the next article →</span></>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}