import { useState } from "react";

const STEPS = ["preferences", "hotels", "itinerary"];

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Mono:wght@300;400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ink: #0d0d14;
    --paper: #f5f2eb;
    --gold: #c9a84c;
    --gold-light: #e8d5a3;
    --muted: #7a7468;
    --card: #fffdf8;
    --border: #e0d9cc;
    --accent: #1a3a5c;
  }

  body { background: var(--paper); color: var(--ink); font-family: 'Cormorant Garamond', Georgia, serif; }

  .app {
    min-height: 100vh;
    background: var(--paper);
    background-image: radial-gradient(ellipse at 20% 10%, rgba(201,168,76,0.06) 0%, transparent 60%),
                      radial-gradient(ellipse at 80% 80%, rgba(26,58,92,0.06) 0%, transparent 60%);
  }

  /* HEADER */
  .header {
    border-bottom: 1px solid var(--border);
    padding: 20px 48px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: rgba(245,242,235,0.9);
    backdrop-filter: blur(8px);
    position: sticky; top: 0; z-index: 10;
  }
  .logo {
    font-size: 1.5rem;
    font-weight: 300;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--ink);
  }
  .logo span { color: var(--gold); }
  .step-indicator {
    display: flex; gap: 8px; align-items: center;
    font-family: 'DM Mono', monospace;
    font-size: 0.7rem;
    letter-spacing: 0.1em;
    color: var(--muted);
  }
  .step-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: var(--border);
    transition: all 0.3s;
  }
  .step-dot.active { background: var(--gold); transform: scale(1.3); }
  .step-dot.done { background: var(--accent); }

  /* HERO */
  .hero {
    text-align: center;
    padding: 72px 24px 48px;
  }
  .hero-label {
    font-family: 'DM Mono', monospace;
    font-size: 0.7rem;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 16px;
  }
  .hero h1 {
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    font-weight: 300;
    line-height: 1.1;
    letter-spacing: -0.01em;
  }
  .hero h1 em { font-style: italic; color: var(--accent); }
  .hero-sub {
    margin-top: 16px;
    font-size: 1.1rem;
    font-weight: 300;
    color: var(--muted);
    letter-spacing: 0.02em;
  }

  /* FORM */
  .form-container {
    max-width: 680px;
    margin: 0 auto 80px;
    padding: 0 24px;
  }
  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .form-group { display: flex; flex-direction: column; gap: 8px; }
  .form-group.full { grid-column: 1 / -1; }
  label {
    font-family: 'DM Mono', monospace;
    font-size: 0.65rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
  }
  input, select {
    border: 1px solid var(--border);
    background: var(--card);
    padding: 12px 16px;
    font-size: 1rem;
    font-family: 'Cormorant Garamond', serif;
    color: var(--ink);
    outline: none;
    transition: border-color 0.2s;
    appearance: none;
  }
  input:focus, select:focus { border-color: var(--gold); }

  .vibe-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .vibe-btn {
    padding: 14px 12px;
    border: 1px solid var(--border);
    background: var(--card);
    cursor: pointer;
    font-family: 'Cormorant Garamond', serif;
    font-size: 0.95rem;
    color: var(--muted);
    transition: all 0.2s;
    text-align: left;
  }
  .vibe-btn:hover { border-color: var(--gold-light); color: var(--ink); }
  .vibe-btn.selected {
    border-color: var(--gold);
    background: rgba(201,168,76,0.08);
    color: var(--ink);
    font-weight: 600;
  }
  .vibe-icon { display: block; font-size: 1.3rem; margin-bottom: 4px; }
  .vibe-small { display: block; font-size: 0.7rem; font-family: 'DM Mono', monospace; letter-spacing: 0.1em; color: var(--muted); margin-top: 2px; }

  .divider {
    height: 1px;
    background: linear-gradient(to right, transparent, var(--border), transparent);
    margin: 28px 0;
  }

  .btn-primary {
    display: block;
    width: 100%;
    padding: 18px;
    background: var(--accent);
    color: var(--paper);
    border: none;
    cursor: pointer;
    font-family: 'DM Mono', monospace;
    font-size: 0.75rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    transition: all 0.2s;
    margin-top: 28px;
  }
  .btn-primary:hover:not(:disabled) { background: var(--ink); }
  .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }

  .btn-secondary {
    display: inline-block;
    padding: 12px 28px;
    border: 1px solid var(--border);
    background: transparent;
    cursor: pointer;
    font-family: 'DM Mono', monospace;
    font-size: 0.65rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
    transition: all 0.2s;
    margin-top: 16px;
  }
  .btn-secondary:hover { border-color: var(--gold); color: var(--ink); }

  /* LOADING */
  .loading-screen {
    text-align: center;
    padding: 80px 24px;
  }
  .loading-ring {
    width: 56px; height: 56px;
    border: 1px solid var(--border);
    border-top-color: var(--gold);
    border-radius: 50%;
    animation: spin 1.2s linear infinite;
    margin: 0 auto 32px;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .loading-screen h3 {
    font-size: 1.5rem;
    font-weight: 300;
    letter-spacing: 0.05em;
    color: var(--ink);
  }
  .loading-screen p {
    margin-top: 8px;
    font-family: 'DM Mono', monospace;
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    color: var(--muted);
    text-transform: uppercase;
  }

  /* HOTELS */
  .results-container {
    max-width: 900px;
    margin: 0 auto 80px;
    padding: 0 24px;
  }
  .section-title {
    text-align: center;
    margin-bottom: 40px;
  }
  .section-title h2 {
    font-size: 2rem;
    font-weight: 300;
  }
  .section-title p {
    margin-top: 8px;
    font-size: 0.9rem;
    color: var(--muted);
    font-family: 'DM Mono', monospace;
    letter-spacing: 0.1em;
  }

  .hotels-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }
  .hotel-card {
    border: 1px solid var(--border);
    background: var(--card);
    padding: 28px 24px;
    cursor: pointer;
    transition: all 0.25s;
    position: relative;
  }
  .hotel-card:hover { border-color: var(--gold); transform: translateY(-2px); box-shadow: 0 8px 32px rgba(0,0,0,0.06); }
  .hotel-card.selected { border-color: var(--gold); background: rgba(201,168,76,0.06); }
  .hotel-rank {
    font-family: 'DM Mono', monospace;
    font-size: 0.6rem;
    letter-spacing: 0.3em;
    color: var(--gold);
    text-transform: uppercase;
    margin-bottom: 12px;
  }
  .hotel-name {
    font-size: 1.25rem;
    font-weight: 600;
    line-height: 1.2;
    margin-bottom: 6px;
  }
  .hotel-location {
    font-size: 0.85rem;
    color: var(--muted);
    font-style: italic;
    margin-bottom: 16px;
  }
  .hotel-price {
    font-family: 'DM Mono', monospace;
    font-size: 0.8rem;
    color: var(--accent);
    letter-spacing: 0.05em;
    margin-bottom: 12px;
  }
  .hotel-stars { color: var(--gold); font-size: 0.8rem; margin-bottom: 12px; }
  .hotel-tags { display: flex; flex-wrap: wrap; gap: 6px; }
  .tag {
    font-family: 'DM Mono', monospace;
    font-size: 0.6rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 4px 8px;
    border: 1px solid var(--border);
    color: var(--muted);
  }
  .hotel-score {
    position: absolute;
    top: 20px; right: 20px;
    font-family: 'DM Mono', monospace;
    font-size: 1.1rem;
    color: var(--gold);
    font-weight: 400;
  }
  .hotel-score small { font-size: 0.6rem; color: var(--muted); display: block; text-align: right; }
  .hotel-desc { font-size: 0.9rem; color: var(--muted); line-height: 1.5; margin-bottom: 14px; }

  .selection-bar {
    margin-top: 32px;
    padding: 20px 24px;
    border: 1px solid var(--gold-light);
    background: rgba(201,168,76,0.06);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
  }
  .selection-bar span { font-size: 0.95rem; color: var(--muted); }
  .selection-bar strong { color: var(--ink); }

  /* ITINERARY */
  .itinerary-header {
    text-align: center;
    padding: 48px 24px 40px;
    border-bottom: 1px solid var(--border);
    margin-bottom: 48px;
  }
  .itinerary-header h2 { font-size: 2.2rem; font-weight: 300; }
  .itinerary-header .meta {
    margin-top: 12px;
    display: flex;
    justify-content: center;
    gap: 24px;
    flex-wrap: wrap;
  }
  .meta-item {
    font-family: 'DM Mono', monospace;
    font-size: 0.65rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .meta-item span { color: var(--gold); }

  .days-container { max-width: 720px; margin: 0 auto 80px; padding: 0 24px; }
  .day-block { margin-bottom: 48px; }
  .day-label {
    font-family: 'DM Mono', monospace;
    font-size: 0.65rem;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 4px;
  }
  .day-title { font-size: 1.6rem; font-weight: 300; margin-bottom: 24px; }
  .timeline { border-left: 1px solid var(--border); padding-left: 24px; margin-left: 8px; }
  .timeline-item {
    position: relative;
    padding-bottom: 24px;
  }
  .timeline-item::before {
    content: '';
    position: absolute;
    left: -29px; top: 6px;
    width: 8px; height: 8px;
    border: 1px solid var(--gold);
    background: var(--paper);
    border-radius: 50%;
  }
  .timeline-time {
    font-family: 'DM Mono', monospace;
    font-size: 0.65rem;
    letter-spacing: 0.15em;
    color: var(--gold);
    margin-bottom: 4px;
  }
  .timeline-event { font-size: 1rem; font-weight: 600; margin-bottom: 4px; }
  .timeline-detail { font-size: 0.9rem; color: var(--muted); line-height: 1.5; }
  .timeline-type {
    display: inline-block;
    font-family: 'DM Mono', monospace;
    font-size: 0.55rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    padding: 3px 7px;
    border: 1px solid var(--border);
    color: var(--muted);
    margin-bottom: 6px;
  }

  .restart-bar {
    text-align: center;
    padding: 48px 24px;
    border-top: 1px solid var(--border);
  }
  .restart-bar p { font-size: 0.9rem; color: var(--muted); margin-bottom: 12px; }

  .error-msg {
    background: rgba(180,0,0,0.06);
    border: 1px solid rgba(180,0,0,0.2);
    padding: 16px 20px;
    margin-top: 20px;
    font-size: 0.9rem;
    color: #8b0000;
  }

  @media (max-width: 600px) {
    .header { padding: 16px 20px; }
    .form-grid { grid-template-columns: 1fr; }
    .hero { padding: 48px 16px 32px; }
    .hotels-grid { grid-template-columns: 1fr; }
  }
`;

const VIBES = [
  { id: "culture", icon: "🏛️", label: "Sightseeing & Culture", sub: "museums, landmarks, history" },
  { id: "nature", icon: "🌿", label: "Nature & Landscape", sub: "parks, mountains, nature" },
  { id: "active", icon: "⚡", label: "Active & Sporty", sub: "hiking, cycling, sports" },
  { id: "relax", icon: "🍷", label: "Relaxation & Gastronomy", sub: "spas, restaurants, cafes" },
];

export default function App() {
  const [step, setStep] = useState("preferences");
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");
  const [error, setError] = useState("");

  const [prefs, setPrefs] = useState({
    destination: "", budget: "", people: "2", duration: "5", vibe: "culture",
  });
  const [hotels, setHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [itinerary, setItinerary] = useState(null);

  const updatePref = (k, v) => setPrefs(p => ({ ...p, [k]: v }));

  function generateHotels() {
    setError("");
    setLoading(true);
    setLoadingMsg("I'm looking for hotels in the database...");

    setTimeout(() => {
      const miasto = prefs.destination || "Selected city";
      
      const mockHotels = [
        {
          rank: 1,
          name: `Grand Hotel ${miasto}`,
          location: "Center / Old Town",
          stars: 4,
          pricePerNight: Math.floor(parseInt(prefs.budget) * 0.15) || 350,
          matchScore: 96,
          description: "Excellent location and service. Perfect place for a vacation, to enjoy your trip.",
          tags: ["Breakfast", "Wi-Fi", "Parking"],
          pros: "Close to main attractions"
        },
        {
          rank: 2,
          name: `Boutique ${prefs.vibe === 'nature' ? 'Eco Resort' : 'City Style'}`,
          location: "Quiet neighborhood",
          stars: 3,
          pricePerNight: Math.floor(parseInt(prefs.budget) * 0.10) || 220,
          matchScore: 88,
          description: "Excellent location and service. Perfect place for a vacation, to enjoy your trip.",
          tags: ["Silence", "Air Conditioning"],
          pros: "Excellent, local atmosphere"
        },
        {
          rank: 3,
          name: "Luxury Palace & SPA",
          location: "Exclusive district",
          stars: 5,
          pricePerNight: Math.floor(parseInt(prefs.budget) * 0.25) || 700,
          matchScore: 75,
          description: "Luxurious stay for the most demanding with a rich relaxation offer.",
          tags: ["Swimming Pool", "SPA", "Restaurant"],
          pros: "Luxurious amenities"
        }
      ];

      setHotels(mockHotels);
      setStep("hotels");
      setLoading(false);
    }, 1500);
  }

  function generateItinerary() {
    if (!selectedHotel) return;
    setError("");
    setLoading(true);
    setLoadingMsg("Generating itinerary…");

    setTimeout(() => {
      const generatedDays = [];
      const dni = parseInt(prefs.duration) || 5;

      for (let i = 1; i <= dni; i++) {
        generatedDays.push({
          day: i,
          theme: `Day ${i} - Discovering ${prefs.destination || "the area"}`,
          events: [
            {
              time: "09:00",
              type: "Breakfast",
              title: `Breakfast at ${selectedHotel.name}`,
              detail: "Have a nutritious meal before heading out to explore the city. We recommend local specialties."
            },
            {
              time: "11:00",
              type: "Attraction",
              title: "Main attractions",
              detail: "Time to achieve your travel goals. Check the map to not miss any hidden gems."
            },
            {
              time: "14:30",
              type: "Lunch",
              title: "Break at a local bistro",
              detail: "Rest with a coffee and a quick, but delicious lunch away from the most touristic streets."
            },
            {
              time: "18:00",
              type: "Evening",
              title: "Stroll and relaxation",
              detail: "Free time to spend according to your preference - shopping, museum or relaxation at the hotel."
            }
          ]
        });
      }

      const mockItinerary = {
        destination: prefs.destination || "Your dream trip",
        summary: "Optimal itinerary tailored to the specified budget and number of travelers.",
        days: generatedDays
      };

      setItinerary(mockItinerary);
      setStep("itinerary");
      setLoading(false);
    }, 1500);
  }

  function reset() {
    setStep("preferences");
    setHotels([]);
    setSelectedHotel(null);
    setItinerary(null);
    setError("");
    setPrefs({ destination: "", budget: "", people: "2", duration: "5", vibe: "culture" });
  }

  const stepIndex = STEPS.indexOf(step);

  return (
    <>
      <style>{css}</style>
      <div className="app">
        {/* HEADER */}
        <header className="header">
          <div className="logo">Tra<span>vel</span></div>
          <div className="step-indicator">
            {STEPS.map((s, i) => (
              <div key={s} className={`step-dot ${i < stepIndex ? "done" : i === stepIndex ? "active" : ""}`} />
            ))}
            <span style={{ marginLeft: 8 }}>{["Preferences", "Hotels", "Itinerary"][stepIndex]}</span>
          </div>
        </header>

        {/* LOADING */}
        {loading && (
          <div className="loading-screen">
            <div className="loading-ring" />
            <h3>Moment…</h3>
            <p>{loadingMsg}</p>
          </div>
        )}

        {/* STEP 1 — PREFERENCES */}
        {!loading && step === "preferences" && (
          <>
            <div className="hero">
              <p className="hero-label">Proof of Concept</p>
              <h1>Your dream<br /><em>trip</em></h1>
              <p className="hero-sub">Enter your preferences — the system will fetch hotels and create a day plan for you.</p>
            </div>
            <div className="form-container">
              <div className="form-grid">
                <div className="form-group full">
                  <label>Destination</label>
                  <input
                    type="text"
                    placeholder="e.g. Prague, Tuscany, Norway…"
                    value={prefs.destination}
                    onChange={e => updatePref("destination", e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Budget (PLN)</label>
                  <input
                    type="number"
                    placeholder="e.g. 4000"
                    value={prefs.budget}
                    onChange={e => updatePref("budget", e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Number of People</label>
                  <select value={prefs.people} onChange={e => updatePref("people", e.target.value)}>
                    {[1,2,3,4,5,6].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? "person" : n < 5 ? "people" : "people"}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Duration of Stay</label>
                  <select value={prefs.duration} onChange={e => updatePref("duration", e.target.value)}>
                    {[3,4,5,6,7,10,14].map(n => (
                      <option key={n} value={n}>{n} days</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="divider" />

              <div className="form-group">
                <label>Travel Style</label>
                <div className="vibe-grid">
                  {VIBES.map(v => (
                    <button
                      key={v.id}
                      className={`vibe-btn${prefs.vibe === v.id ? " selected" : ""}`}
                      onClick={() => updatePref("vibe", v.id)}
                    >
                      <span className="vibe-icon">{v.icon}</span>
                      {v.label}
                      <span className="vibe-small">{v.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              {error && <div className="error-msg">{error}</div>}

              <button
                className="btn-primary"
                onClick={generateHotels}
                disabled={!prefs.budget}
              >
                Download hotel ranking →
              </button>
            </div>
          </>
        )}

        {/* STEP 2 — HOTELS */}
        {!loading && step === "hotels" && (
          <div className="results-container">
            <div style={{ paddingTop: 48 }} />
            <div className="section-title">
              <h2>Ranked Matching Hotels</h2>
              <p>Fetched from the database based on your preferences</p>
            </div>
            <div className="hotels-grid">
              {hotels.map((h, i) => (
                <div
                  key={i}
                  className={`hotel-card${selectedHotel === h ? " selected" : ""}`}
                  onClick={() => setSelectedHotel(selectedHotel === h ? null : h)}
                >
                  <div className="hotel-rank">#{h.rank} match</div>
                  <div className="hotel-score">
                    {h.matchScore}<small>/ 100</small>
                  </div>
                  <div className="hotel-name">{h.name}</div>
                  <div className="hotel-location">{h.location}</div>
                  <div className="hotel-stars">{"★".repeat(h.stars)}{"☆".repeat(5 - h.stars)}</div>
                  <div className="hotel-price">{h.pricePerNight} PLN / night</div>
                  <div className="hotel-desc">{h.description}</div>
                  <div className="hotel-tags">
                    {(h.tags || []).map((t, j) => <span key={j} className="tag">{t}</span>)}
                  </div>
                </div>
              ))}
            </div>

            {selectedHotel && (
              <div className="selection-bar">
                <span>Selected Hotel: <strong>{selectedHotel.name}</strong></span>
                <button className="btn-primary" style={{ width: "auto", marginTop: 0 }} onClick={generateItinerary}>
                  Download Itinerary →
                </button>
              </div>
            )}
            {!selectedHotel && (
              <p style={{ textAlign: "center", marginTop: 24, color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.1em" }}>
                CLICK ON A HOTEL TO SELECT IT
              </p>
            )}
            {error && <div className="error-msg">{error}</div>}
            <div style={{ textAlign: "center" }}>
              <button className="btn-secondary" onClick={reset}>← Change Preferences</button>
            </div>
          </div>
        )}

        {/* STEP 3 — ITINERARY */}
        {!loading && step === "itinerary" && itinerary && (
          <>
            <div className="itinerary-header">
              <p className="hero-label" style={{ textAlign: "center" }}>Your Travel Itinerary</p>
              <h2>{itinerary.destination}</h2>
              <p style={{ marginTop: 8, fontStyle: "italic", color: "var(--muted)", fontSize: "1rem" }}>{itinerary.summary}</p>
              <div className="meta">
                <div className="meta-item">Hotel: <span>{selectedHotel?.name}</span></div>
                <div className="meta-item">Duration: <span>{prefs.duration} days</span></div>
                <div className="meta-item">People: <span>{prefs.people}</span></div>
                <div className="meta-item">Budget: <span>{prefs.budget} PLN</span></div>
              </div>
            </div>
            <div className="days-container">
              {(itinerary.days || []).map((day, di) => (
                <div key={di} className="day-block">
                  <div className="day-label">Day {day.day}</div>
                  <div className="day-title">{day.theme}</div>
                  <div className="timeline">
                    {(day.events || []).map((ev, ei) => (
                      <div key={ei} className="timeline-item">
                        <div className="timeline-time">{ev.time}</div>
                        <div className="timeline-type">{ev.type}</div>
                        <div className="timeline-event">{ev.title}</div>
                        <div className="timeline-detail">{ev.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {error && <div className="error-msg" style={{ maxWidth: 720, margin: "0 auto 24px", padding: "0 24px" }}>{error}</div>}
            <div className="restart-bar">
              <p>Do you want to plan a different trip?</p>
              <button className="btn-secondary" onClick={reset}>Start Over</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}