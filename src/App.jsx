import { useState } from "react";

const WORKERS = [
  { id: 1, name: "Ahmed Al Rashidi", role: "Waiter", venue: "Nobu Dubai", emoji: "👨🏽‍🍳", color: "#C8A96E", totalTips: 1240, tipsToday: 85 },
  { id: 2, name: "Maria Santos", role: "Housekeeper", venue: "Burj Al Arab", emoji: "🏨", color: "#7EB8A4", totalTips: 980, tipsToday: 55 },
];

const TIP_AMOUNTS = [10, 20, 50, 100];

const SCREENS = {
  TAP: "tap", SUCCESS: "success", RATING: "rating", RATED: "rated",
  WORKER_DASH: "worker_dash", ONBOARD: "onboard", REGISTER: "register", REGISTERED: "registered",
};

const INITIAL_TIP_HISTORY = {
  1: [
    { time: "14:22", amount: 20, flag: "🇩🇰", stars: 5, comment: "Fantastic service!" },
    { time: "13:45", amount: 10, flag: "🇬🇧", stars: 4, comment: "" },
    { time: "12:08", amount: 50, flag: "🇦🇪", stars: 5, comment: "Best waiter in Dubai" },
    { time: "11:30", amount: 5,  flag: "🇩🇪", stars: 3, comment: "" },
  ],
  2: [
    { time: "15:10", amount: 30, flag: "🇺🇸", stars: 5, comment: "Room was spotless!" },
    { time: "13:00", amount: 20, flag: "🇫🇷", stars: 4, comment: "" },
    { time: "10:45", amount: 15, flag: "🇨🇳", stars: 0, comment: "" },
  ],
};

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Outfit:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #0A0A0A; min-height: 100vh; display: flex; align-items: center; justify-content: center; font-family: 'Outfit', sans-serif; }
  .phone-wrap { width: 390px; min-height: 844px; background: #F5F0E8; border-radius: 48px; overflow: hidden; position: relative; box-shadow: 0 40px 120px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08); }
  .screen { width: 100%; min-height: 844px; display: flex; flex-direction: column; animation: fadeIn 0.35s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes ripple { 0% { transform: scale(1); opacity: 0.6; } 100% { transform: scale(2.2); opacity: 0; } }
  @keyframes checkPop { 0% { transform: scale(0); } 70% { transform: scale(1.15); } 100% { transform: scale(1); } }
  @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.04); } }
  .nfc-ripple { position: absolute; border-radius: 50%; border: 2px solid currentColor; animation: ripple 1.8s ease-out infinite; }
  .btn-primary { background: #1A1A1A; color: #F5F0E8; border: none; border-radius: 16px; padding: 18px; font-family: 'Outfit', sans-serif; font-size: 16px; font-weight: 600; cursor: pointer; width: 100%; transition: all 0.2s; letter-spacing: 0.3px; }
  .btn-primary:hover { background: #2D2D2D; transform: translateY(-1px); }
  .btn-primary:active { transform: translateY(0); }
  .btn-gold { background: linear-gradient(135deg, #C8A96E, #A8824A); color: white; border: none; border-radius: 16px; padding: 18px; font-family: 'Outfit', sans-serif; font-size: 16px; font-weight: 600; cursor: pointer; width: 100%; transition: all 0.2s; box-shadow: 0 4px 20px rgba(200,169,110,0.4); }
  .btn-ghost { background: transparent; color: #999; border: 1.5px solid #DDD; border-radius: 16px; padding: 16px; font-family: 'Outfit', sans-serif; font-size: 15px; cursor: pointer; width: 100%; transition: all 0.2s; }
  .btn-ghost:hover { border-color: #1A1A1A; color: #1A1A1A; }
  .tip-chip { border: 2px solid #E8E0D0; background: white; border-radius: 14px; padding: 14px 10px; font-family: 'Outfit', sans-serif; font-size: 17px; font-weight: 600; cursor: pointer; transition: all 0.18s; color: #1A1A1A; }
  .tip-chip.selected { border-color: #C8A96E; background: #C8A96E; color: white; transform: scale(1.05); box-shadow: 0 4px 16px rgba(200,169,110,0.35); }
  .tip-chip:hover:not(.selected) { border-color: #C8A96E; background: #FDF8F0; }
  .star-btn { background: none; border: none; cursor: pointer; font-size: 38px; transition: transform 0.15s; padding: 4px; line-height: 1; }
  .star-btn:hover { transform: scale(1.25); }
  .tip-row { background: white; border-radius: 14px; padding: 14px 16px; margin-bottom: 10px; border: 1px solid #F0EAE0; transition: all 0.2s; cursor: pointer; }
  .tip-row:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.08); transform: translateY(-1px); }
  .tip-detail { background: #FFFCF7; border-radius: 14px; padding: 16px; margin-top: 8px; border: 1px solid #F0EAE0; animation: fadeIn 0.2s ease; }
  .form-input { width: 100%; padding: 15px 16px; border: 2px solid #E8E0D0; border-radius: 14px; font-size: 15px; font-family: 'Outfit', sans-serif; background: white; outline: none; color: #1A1A1A; transition: border-color 0.2s; }
  .form-input:focus { border-color: #C8A96E; }
  .demo-nav { position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%); display: flex; gap: 8px; background: rgba(10,10,10,0.85); padding: 10px 14px; border-radius: 30px; backdrop-filter: blur(10px); z-index: 100; }
  .demo-nav button { background: rgba(255,255,255,0.1); color: white; border: 1px solid rgba(255,255,255,0.15); border-radius: 20px; padding: 8px 14px; font-size: 12px; font-family: 'Outfit', sans-serif; cursor: pointer; transition: all 0.2s; white-space: nowrap; }
  .demo-nav button:hover, .demo-nav button.active { background: #C8A96E; border-color: #C8A96E; }
  .serif { font-family: 'DM Serif Display', serif; }
  .stat-card { background: white; border-radius: 20px; padding: 20px; display: flex; flex-direction: column; gap: 4px; }
`;

function Stars({ count, size = 14 }) {
  return (
    <span style={{ display: "inline-flex", gap: 1 }}>
      {[1,2,3,4,5].map(s => <span key={s} style={{ fontSize: size }}>{s <= count ? "⭐" : "☆"}</span>)}
    </span>
  );
}

function CustomerTapScreen({ worker, onSelectTip, tapped, onSimulateTap }) {
  const [selected, setSelected] = useState(null);
  const [custom, setCustom] = useState("");
  const finalAmount = custom ? parseInt(custom) : selected;

  if (!tapped) return (
    <div className="screen" style={{ background: "#F5F0E8", alignItems: "center", justifyContent: "center", padding: 40, textAlign: "center" }}>
      <p style={{ fontSize: 11, letterSpacing: 3, color: "#C8A96E", textTransform: "uppercase", fontWeight: 600, marginBottom: 60 }}>TIPPIT</p>
      <div style={{ position: "relative", width: 180, height: 180, marginBottom: 50 }}>
        {[0,1,2].map(i => <div key={i} className="nfc-ripple" style={{ width: "100%", height: "100%", color: "#C8A96E", animationDelay: `${i * 0.6}s` }} />)}
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "#1A1A1A", borderRadius: "50%", fontSize: 48 }}>📲</div>
      </div>
      <p className="serif" style={{ fontSize: 28, color: "#1A1A1A", marginBottom: 12 }}>Hold your phone close</p>
      <p style={{ color: "#888", fontSize: 15, lineHeight: 1.6, marginBottom: 60 }}>Tap the bracelet or pin on the staff member's clothing to tip</p>
      <button className="btn-primary" onClick={onSimulateTap}>Simulate NFC tap →</button>
    </div>
  );

  return (
    <div className="screen" style={{ background: "#F5F0E8" }}>
      <div style={{ background: "#1A1A1A", padding: "60px 28px 36px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.04, backgroundImage: "radial-gradient(circle, #C8A96E 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div style={{ position: "relative" }}>
          <p style={{ color: "#C8A96E", fontSize: 11, letterSpacing: 3, fontWeight: 600, marginBottom: 20, textTransform: "uppercase" }}>TIPPIT · DUBAI</p>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 72, height: 72, borderRadius: "50%", background: `linear-gradient(135deg, ${worker.color}, ${worker.color}99)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, border: "3px solid rgba(200,169,110,0.4)" }}>{worker.emoji}</div>
            <div>
              <p className="serif" style={{ color: "white", fontSize: 24, lineHeight: 1.1 }}>{worker.name}</p>
              <p style={{ color: "#999", fontSize: 14, marginTop: 4 }}>{worker.role} · {worker.venue}</p>
            </div>
          </div>
        </div>
      </div>
      <div style={{ padding: "28px 24px", flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
        <div>
          <p style={{ fontSize: 13, color: "#888", letterSpacing: 1, textTransform: "uppercase", fontWeight: 600, marginBottom: 14 }}>Select amount (AED)</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10 }}>
            {TIP_AMOUNTS.map(amt => (
              <button key={amt} className={`tip-chip ${selected === amt && !custom ? "selected" : ""}`} onClick={() => { setSelected(amt); setCustom(""); }} style={{ textAlign: "center" }}>{amt}</button>
            ))}
          </div>
        </div>
        <div>
          <p style={{ fontSize: 13, color: "#888", letterSpacing: 1, textTransform: "uppercase", fontWeight: 600, marginBottom: 10 }}>Or enter custom amount</p>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "#999", fontSize: 16, fontWeight: 500 }}>AED</span>
            <input type="number" value={custom} onChange={e => { setCustom(e.target.value); setSelected(null); }} placeholder="0"
              style={{ width: "100%", padding: "16px 16px 16px 56px", border: "2px solid", borderColor: custom ? "#C8A96E" : "#E8E0D0", borderRadius: 14, fontSize: 18, fontWeight: 600, fontFamily: "Outfit, sans-serif", background: "white", outline: "none", color: "#1A1A1A" }} />
          </div>
        </div>
        <div style={{ background: "white", borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, border: "1px solid #E8E0D0" }}>
          <span style={{ fontSize: 20 }}>🔒</span>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: "#1A1A1A" }}>100% directly to {worker.name.split(" ")[0]}</p>
            <p style={{ fontSize: 12, color: "#888", marginTop: 1 }}>Your tip never goes through the restaurant</p>
          </div>
        </div>
        <div style={{ flex: 1 }} />
        <button className="btn-gold" onClick={() => finalAmount && onSelectTip(finalAmount, worker)} disabled={!finalAmount}
          style={{ opacity: finalAmount ? 1 : 0.4, animation: finalAmount ? "pulse 2s infinite" : "none", fontSize: 17 }}>
          {finalAmount ? `💳  Pay AED ${finalAmount} with Apple Pay` : "Select an amount"}
        </button>
        <p style={{ textAlign: "center", fontSize: 12, color: "#BBB" }}>Secured via Stripe · No Tippit account needed</p>
      </div>
    </div>
  );
}

function SuccessScreen({ amount, worker, onRate, onBack }) {
  return (
    <div className="screen" style={{ background: "#1A1A1A", alignItems: "center", justifyContent: "center", padding: 32, textAlign: "center" }}>
      <div style={{ width: 96, height: 96, borderRadius: "50%", background: "linear-gradient(135deg, #C8A96E, #A8824A)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, marginBottom: 32, animation: "checkPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)", boxShadow: "0 0 60px rgba(200,169,110,0.4)" }}>✓</div>
      <p className="serif" style={{ color: "white", fontSize: 36, marginBottom: 8 }}>AED {amount} sent!</p>
      <p style={{ color: "#888", fontSize: 15, lineHeight: 1.6, maxWidth: 260, margin: "0 auto 40px" }}>Your tip went directly to <span style={{ color: "#C8A96E" }}>{worker.name}</span></p>
      <div style={{ background: "#242424", borderRadius: 20, padding: 24, width: "100%", marginBottom: 32, textAlign: "left" }}>
        {[["Amount", `AED ${amount}`], ["Recipient", worker.name], ["Fee", "AED 0 for you"]].map(([label, val], i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: i < 2 ? 14 : 0 }}>
            <span style={{ color: "#666", fontSize: 14 }}>{label}</span>
            <span style={{ color: i === 2 ? "#C8A96E" : "white", fontWeight: 600 }}>{val}</span>
          </div>
        ))}
      </div>
      <button className="btn-gold" onClick={onRate} style={{ marginBottom: 12 }}>⭐ Rate the service</button>
      <button className="btn-ghost" onClick={onBack} style={{ borderColor: "#333", color: "#666" }}>Skip — go back</button>
    </div>
  );
}

function RatingScreen({ worker, onDone }) {
  const [stars, setStars] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState("");
  return (
    <div className="screen" style={{ background: "#F5F0E8", padding: 32, justifyContent: "center" }}>
      <p style={{ fontSize: 11, letterSpacing: 3, color: "#C8A96E", textTransform: "uppercase", fontWeight: 600, marginBottom: 40, textAlign: "center" }}>TIPPIT · RATING</p>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 32 }}>
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: `linear-gradient(135deg, ${worker.color}, ${worker.color}99)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, marginBottom: 14 }}>{worker.emoji}</div>
        <p className="serif" style={{ fontSize: 22, color: "#1A1A1A" }}>How was {worker.name.split(" ")[0]}?</p>
        <p style={{ color: "#888", fontSize: 14, marginTop: 4 }}>Your feedback is anonymous</p>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 4, marginBottom: 32 }}>
        {[1,2,3,4,5].map(s => (
          <button key={s} className="star-btn" onMouseEnter={() => setHovered(s)} onMouseLeave={() => setHovered(0)} onClick={() => setStars(s)}>
            {s <= (hovered || stars) ? "⭐" : "☆"}
          </button>
        ))}
      </div>
      <div style={{ marginBottom: 24 }}>
        <textarea placeholder="Leave a comment... (optional)" value={comment} onChange={e => setComment(e.target.value)} rows={4}
          style={{ width: "100%", border: "2px solid #E8E0D0", borderRadius: 14, padding: "14px 16px", fontSize: 15, fontFamily: "Outfit, sans-serif", resize: "none", outline: "none", background: "white", color: "#1A1A1A" }} />
      </div>
      <button className={stars > 0 ? "btn-gold" : "btn-ghost"} onClick={() => stars > 0 && onDone(stars, comment)} style={{ marginBottom: 12, opacity: stars > 0 ? 1 : 0.5 }}>Submit rating</button>
      <button className="btn-ghost" onClick={() => onDone(0, "")}>Skip</button>
    </div>
  );
}

function RatedScreen({ stars, worker, onBack }) {
  return (
    <div className="screen" style={{ background: "#1A1A1A", alignItems: "center", justifyContent: "center", padding: 32, textAlign: "center" }}>
      <div style={{ fontSize: 72, marginBottom: 24 }}>🎉</div>
      <p className="serif" style={{ color: "white", fontSize: 32, marginBottom: 12 }}>Thank you!</p>
      <div style={{ display: "flex", justifyContent: "center", gap: 4, marginBottom: 16 }}>
        {[1,2,3,4,5].map(s => <span key={s} style={{ fontSize: 28 }}>{s <= stars ? "⭐" : "☆"}</span>)}
      </div>
      <p style={{ color: "#888", fontSize: 15, lineHeight: 1.6, maxWidth: 260, margin: "0 auto 40px" }}>
        Your rating of <span style={{ color: "#C8A96E" }}>{worker.name}</span> has been received
      </p>
      <button className="btn-ghost" onClick={onBack} style={{ borderColor: "#333", color: "#666" }}>Back to start</button>
    </div>
  );
}

function WorkerDashboard({ worker, tipHistory }) {
  const [expandedIdx, setExpandedIdx] = useState(null);
  const history = tipHistory[worker.id] || [];
  const ratedTips = history.filter(t => t.stars > 0);
  const avgRating = ratedTips.length > 0 ? (ratedTips.reduce((s, t) => s + t.stars, 0) / ratedTips.length).toFixed(1) : "—";

  return (
    <div className="screen" style={{ background: "#F5F0E8" }}>
      <div style={{ background: "#1A1A1A", padding: "60px 24px 28px" }}>
        <p style={{ color: "#C8A96E", fontSize: 11, letterSpacing: 3, fontWeight: 600, marginBottom: 16, textTransform: "uppercase" }}>My Tippit</p>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: `linear-gradient(135deg, ${worker.color}, ${worker.color}99)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{worker.emoji}</div>
          <div>
            <p style={{ color: "white", fontWeight: 600, fontSize: 17 }}>{worker.name}</p>
            <p style={{ color: "#666", fontSize: 13 }}>{worker.venue}</p>
          </div>
        </div>
      </div>
      <div style={{ margin: "20px 20px 0", background: "linear-gradient(135deg, #C8A96E, #A8824A)", borderRadius: 20, padding: 24, boxShadow: "0 8px 30px rgba(200,169,110,0.35)" }}>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, marginBottom: 6 }}>Balance</p>
        <p className="serif" style={{ color: "white", fontSize: 42 }}>AED {worker.totalTips}</p>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, marginTop: 6 }}>+AED {worker.tipsToday} today</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, margin: "16px 20px" }}>
        <div className="stat-card"><span style={{ fontSize: 22 }}>🪙</span><p style={{ fontSize: 22, fontWeight: 700, color: "#1A1A1A", marginTop: 8 }}>{history.length}</p><p style={{ fontSize: 12, color: "#888" }}>Tips today</p></div>
        <div className="stat-card"><span style={{ fontSize: 22 }}>⭐</span><p style={{ fontSize: 22, fontWeight: 700, color: "#1A1A1A", marginTop: 8 }}>{avgRating}</p><p style={{ fontSize: 12, color: "#888" }}>Avg. rating</p></div>
      </div>
      <div style={{ margin: "0 20px" }}>
        <p style={{ fontSize: 13, color: "#888", letterSpacing: 1, textTransform: "uppercase", fontWeight: 600, marginBottom: 12 }}>Recent tips</p>
        {history.map((tip, i) => (
          <div key={i}>
            <div className="tip-row" onClick={() => setExpandedIdx(expandedIdx === i ? null : i)}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 22 }}>{tip.flag}</span>
                  <div>
                    <p style={{ fontSize: 13, color: "#888" }}>{tip.time}</p>
                    {tip.stars > 0 ? <Stars count={tip.stars} size={12} /> : <p style={{ fontSize: 11, color: "#CCC", marginTop: 2 }}>No rating</p>}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <p style={{ fontWeight: 700, color: "#1A1A1A", fontSize: 16 }}>+AED {tip.amount}</p>
                  <span style={{ color: "#C8A96E", fontSize: 11, display: "inline-block", transition: "transform 0.2s", transform: expandedIdx === i ? "rotate(180deg)" : "rotate(0deg)" }}>▼</span>
                </div>
              </div>
            </div>
            {expandedIdx === i && (
              <div className="tip-detail">
                {tip.stars > 0 ? (
                  <>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: tip.comment ? 10 : 0 }}>
                      <Stars count={tip.stars} size={18} />
                      <span style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>{tip.stars}/5</span>
                    </div>
                    {tip.comment
                      ? <div style={{ background: "white", borderRadius: 10, padding: "10px 14px", border: "1px solid #EEE8DE" }}><p style={{ fontSize: 14, color: "#555", fontStyle: "italic", lineHeight: 1.5 }}>"{tip.comment}"</p></div>
                      : <p style={{ fontSize: 13, color: "#AAA" }}>No comment left</p>}
                  </>
                ) : (
                  <p style={{ fontSize: 13, color: "#AAA" }}>This customer did not leave a rating</p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      <div style={{ padding: "20px 20px 40px" }}>
        <button className="btn-primary" style={{ fontSize: 15 }}>Transfer to bank account</button>
      </div>
    </div>
  );
}

function OnboardScreen({ onStartRegister }) {
  const [step, setStep] = useState(0);
  const steps = [
    { icon: "📦", title: "You receive your chip", desc: "An NFC pin for your clothing or a bracelet. No setup needed on the chip itself." },
    { icon: "📱", title: "Register in 2 minutes", desc: "Name, photo, and your phone number. We send tips directly there." },
    { icon: "💸", title: "Receive tips", desc: "Customers tap your chip. You see the money instantly in the app." },
  ];
  return (
    <div className="screen" style={{ background: "#F5F0E8", padding: 32, justifyContent: "center" }}>
      <p style={{ fontSize: 11, letterSpacing: 3, color: "#C8A96E", textTransform: "uppercase", fontWeight: 600, marginBottom: 48, textAlign: "center" }}>TIPPIT · ONBOARDING</p>
      <div style={{ background: "white", borderRadius: 24, padding: 32, textAlign: "center", border: "1px solid #E8E0D0", marginBottom: 24 }}>
        <div style={{ fontSize: 56, marginBottom: 20 }}>{steps[step].icon}</div>
        <p className="serif" style={{ fontSize: 26, color: "#1A1A1A", marginBottom: 12 }}>{steps[step].title}</p>
        <p style={{ color: "#888", fontSize: 15, lineHeight: 1.7 }}>{steps[step].desc}</p>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 32 }}>
        {steps.map((_, i) => <div key={i} style={{ width: i === step ? 24 : 8, height: 8, borderRadius: 4, background: i === step ? "#C8A96E" : "#DDD", transition: "all 0.3s" }} />)}
      </div>
      {step < steps.length - 1
        ? <button className="btn-primary" onClick={() => setStep(s => s + 1)}>Next →</button>
        : <button className="btn-gold" onClick={onStartRegister}>Create free account</button>
      }
    </div>
  );
}

function RegisterScreen({ onDone }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "", role: "", phone: "", pin: "" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const steps = [
    {
      title: "Your name & role",
      subtitle: "This is what customers will see when they tap your chip.",
      content: (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <p style={{ fontSize: 12, color: "#888", fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>Full name</p>
            <input className="form-input" placeholder="e.g. Ahmed Al Rashidi" value={form.name} onChange={e => set("name", e.target.value)} />
          </div>
          <div>
            <p style={{ fontSize: 12, color: "#888", fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>Your role</p>
            <input className="form-input" placeholder="e.g. Waiter, Driver, Housekeeper" value={form.role} onChange={e => set("role", e.target.value)} />
          </div>
        </div>
      ),
      valid: form.name.length > 1 && form.role.length > 1,
    },
    {
      title: "Phone number",
      subtitle: "Tips are sent directly to your number. We support UAE, Philippines, India & more.",
      content: (
        <div>
          <p style={{ fontSize: 12, color: "#888", fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>Mobile number</p>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "#999", fontSize: 15, fontWeight: 500 }}>+</span>
            <input className="form-input" placeholder="971 50 123 4567" value={form.phone} onChange={e => set("phone", e.target.value)} style={{ paddingLeft: 32 }} type="tel" />
          </div>
          <div style={{ marginTop: 16, background: "#FDF8F0", borderRadius: 12, padding: "12px 14px", border: "1px solid #F0E8D8" }}>
            <p style={{ fontSize: 13, color: "#A87840", fontWeight: 600 }}>💡 How you receive tips</p>
            <p style={{ fontSize: 12, color: "#888", marginTop: 4, lineHeight: 1.5 }}>Tips land in your Tippit wallet instantly. Transfer to your local bank anytime — UAE, PH, IN and 30+ countries.</p>
          </div>
        </div>
      ),
      valid: form.phone.length > 6,
    },
    {
      title: "Set a PIN",
      subtitle: "A 4-digit PIN to access your Tippit account and approve transfers.",
      content: (
        <div>
          <p style={{ fontSize: 12, color: "#888", fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>4-digit PIN</p>
          <input className="form-input" placeholder="••••" value={form.pin} onChange={e => set("pin", e.target.value.slice(0, 4))} type="password" inputMode="numeric" maxLength={4} style={{ fontSize: 24, letterSpacing: 8, textAlign: "center" }} />
          <p style={{ fontSize: 12, color: "#BBB", marginTop: 10, textAlign: "center" }}>Never share your PIN with anyone</p>
        </div>
      ),
      valid: form.pin.length === 4,
    },
    {
      title: "Activate your chip",
      subtitle: "Hold your NFC chip close to the phone to link it to your account.",
      content: (
        <div style={{ textAlign: "center" }}>
          <div style={{ position: "relative", width: 140, height: 140, margin: "0 auto 24px" }}>
            {[0,1,2].map(i => <div key={i} className="nfc-ripple" style={{ width: "100%", height: "100%", color: "#C8A96E", animationDelay: `${i * 0.6}s` }} />)}
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "#1A1A1A", borderRadius: "50%", fontSize: 36 }}>📟</div>
          </div>
          <div style={{ background: "white", borderRadius: 16, padding: 20, border: "1px solid #E8E0D0", textAlign: "left" }}>
            {[`Name: ${form.name}`, `Role: ${form.role}`, `Phone: +${form.phone}`].map(l => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #F5F0E8" }}>
                <p style={{ fontSize: 14, color: "#888" }}>{l.split(":")[0]}</p>
                <p style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>{l.split(":")[1]}</p>
              </div>
            ))}
          </div>
        </div>
      ),
      valid: true,
    },
  ];

  const cur = steps[step];

  return (
    <div className="screen" style={{ background: "#F5F0E8" }}>
      <div style={{ background: "#1A1A1A", padding: "50px 24px 28px" }}>
        <p style={{ color: "#C8A96E", fontSize: 11, letterSpacing: 3, fontWeight: 600, marginBottom: 20, textTransform: "uppercase" }}>TIPPIT · Create account</p>
        <div style={{ display: "flex", gap: 6 }}>
          {steps.map((_, i) => <div key={i} style={{ flex: 1, height: 4, borderRadius: 4, background: i <= step ? "#C8A96E" : "#333", transition: "background 0.3s" }} />)}
        </div>
        <p style={{ color: "#666", fontSize: 12, marginTop: 10 }}>Step {step + 1} of {steps.length}</p>
      </div>
      <div style={{ padding: "28px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
        <p className="serif" style={{ fontSize: 26, color: "#1A1A1A", marginBottom: 8 }}>{cur.title}</p>
        <p style={{ color: "#888", fontSize: 14, lineHeight: 1.6, marginBottom: 28 }}>{cur.subtitle}</p>
        <div style={{ flex: 1 }}>{cur.content}</div>
        <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 10 }}>
          <button className={cur.valid ? "btn-gold" : "btn-ghost"} style={{ opacity: cur.valid ? 1 : 0.5 }}
            onClick={() => cur.valid && (step < steps.length - 1 ? setStep(s => s + 1) : onDone(form))}>
            {step < steps.length - 1 ? "Continue →" : "Activate chip & finish"}
          </button>
          {step > 0 && <button className="btn-ghost" onClick={() => setStep(s => s - 1)}>← Back</button>}
        </div>
      </div>
    </div>
  );
}

function RegisteredScreen({ form, onBack }) {
  return (
    <div className="screen" style={{ background: "#1A1A1A", alignItems: "center", justifyContent: "center", padding: 32, textAlign: "center" }}>
      <div style={{ width: 96, height: 96, borderRadius: "50%", background: "linear-gradient(135deg, #C8A96E, #A8824A)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, marginBottom: 32, animation: "checkPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)", boxShadow: "0 0 60px rgba(200,169,110,0.4)" }}>✓</div>
      <p className="serif" style={{ color: "white", fontSize: 32, marginBottom: 8 }}>You're all set, {form.name.split(" ")[0]}!</p>
      <p style={{ color: "#888", fontSize: 15, lineHeight: 1.6, maxWidth: 260, margin: "0 auto 32px" }}>
        Your Tippit chip is active. Customers can now tip you directly by tapping your bracelet or pin.
      </p>
      <div style={{ background: "#242424", borderRadius: 20, padding: 24, width: "100%", marginBottom: 32, textAlign: "left" }}>
        {[["Name", form.name], ["Role", form.role], ["Phone", `+${form.phone}`], ["Chip status", "✅ Active"]].map(([label, val], i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: i < 3 ? 14 : 0 }}>
            <span style={{ color: "#666", fontSize: 14 }}>{label}</span>
            <span style={{ color: "white", fontWeight: 600, fontSize: 14 }}>{val}</span>
          </div>
        ))}
      </div>
      <button className="btn-gold" onClick={onBack}>Go to my dashboard</button>
    </div>
  );
}

export default function TippitMVP() {
  const [screen, setScreen] = useState(SCREENS.TAP);
  const [worker, setWorker] = useState(WORKERS[0]);
  const [tipAmount, setTipAmount] = useState(null);
  const [tapped, setTapped] = useState(false);
  const [ratingStars, setRatingStars] = useState(0);
  const [tipHistory, setTipHistory] = useState(INITIAL_TIP_HISTORY);
  const [registeredForm, setRegisteredForm] = useState(null);

  const now = new Date();
  const timeStr = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;

  const handleTip = (amount, w) => { setTipAmount(amount); setWorker(w); setScreen(SCREENS.SUCCESS); };
  const handleBack = () => { setScreen(SCREENS.TAP); setTapped(false); };
  const handleRatingDone = (stars, comment) => {
    const newEntry = { time: timeStr, amount: tipAmount, flag: "🌍", stars, comment: comment || "" };
    setTipHistory(prev => ({ ...prev, [worker.id]: [newEntry, ...prev[worker.id]] }));
    setRatingStars(stars);
    setScreen(stars > 0 ? SCREENS.RATED : SCREENS.TAP);
    if (stars === 0) setTapped(false);
  };

  return (
    <>
      <style>{styles}</style>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <p style={{ color: "#C8A96E", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", fontWeight: 600, marginBottom: 16 }}>TIPPIT · MVP PROTOTYPE</p>
        <div className="phone-wrap">
          {screen === SCREENS.TAP && <CustomerTapScreen worker={worker} onSelectTip={handleTip} tapped={tapped} onSimulateTap={() => setTapped(true)} />}
          {screen === SCREENS.SUCCESS && <SuccessScreen amount={tipAmount} worker={worker} onRate={() => setScreen(SCREENS.RATING)} onBack={handleBack} />}
          {screen === SCREENS.RATING && <RatingScreen worker={worker} onDone={handleRatingDone} />}
          {screen === SCREENS.RATED && <RatedScreen stars={ratingStars} worker={worker} onBack={handleBack} />}
          {screen === SCREENS.WORKER_DASH && <WorkerDashboard worker={worker} tipHistory={tipHistory} />}
          {screen === SCREENS.ONBOARD && <OnboardScreen onStartRegister={() => setScreen(SCREENS.REGISTER)} />}
          {screen === SCREENS.REGISTER && <RegisterScreen onDone={(form) => { setRegisteredForm(form); setScreen(SCREENS.REGISTERED); }} />}
          {screen === SCREENS.REGISTERED && <RegisteredScreen form={registeredForm} onBack={() => setScreen(SCREENS.WORKER_DASH)} />}
        </div>
      </div>
      <div className="demo-nav">
        <button className={screen === SCREENS.TAP ? "active" : ""} onClick={() => { setScreen(SCREENS.TAP); setTapped(false); }}>📲 Customer tap</button>
        <button className={screen === SCREENS.WORKER_DASH ? "active" : ""} onClick={() => setScreen(SCREENS.WORKER_DASH)}>💰 Employee</button>
        <button className={screen === SCREENS.ONBOARD ? "active" : ""} onClick={() => setScreen(SCREENS.ONBOARD)}>✅ Onboarding</button>
      </div>
    </>
  );
}
