import { useState, useEffect, useRef } from "react";

// ── Brand tokens ──────────────────────────────────────────────
const C = {
  navy:   "#0D2B4E",
  navyL:  "#1A3F6F",
  green:  "#1E7A3C",
  greenL: "#27A84F",
  gold:   "#F0A500",
  goldL:  "#FFD04A",
  white:  "#FFFFFF",
  offW:   "#F7F9FC",
  text:   "#1A1A2E",
  muted:  "#5A6A7A",
  border: "#DDE4EF",
};

// ── Tiny helpers ──────────────────────────────────────────────
const btn = (bg, fg = "#fff", border = "none") => ({
  background: bg, color: fg, border,
  padding: "12px 28px", borderRadius: 50, fontWeight: 700,
  fontSize: 15, cursor: "pointer", transition: "all .2s",
  fontFamily: "inherit", display: "inline-block",
});

const card = {
  background: C.white, borderRadius: 16,
  boxShadow: "0 4px 24px rgba(13,43,78,.10)",
  padding: 28, transition: "transform .2s, box-shadow .2s",
};

// ── FGI SVG Logo Mark (simplified) ───────────────────────────
function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <circle cx="40" cy="40" r="38" fill={C.navy} />
      <text x="40" y="52" textAnchor="middle" fill={C.gold}
        fontSize="28" fontWeight="900" fontFamily="Georgia,serif">FGI</text>
    </svg>
  );
}

// ── Navigation ────────────────────────────────────────────────
const NAVLINKS = ["Home","About","Programs","Mentors","AI Mentor","Donate","Contact"];

function Navbar({ page, setPage }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const navStyle = {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
    background: scrolled ? C.navy : "rgba(13,43,78,.92)",
    backdropFilter: "blur(12px)",
    boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,.25)" : "none",
    transition: "all .3s",
  };

  return (
    <nav style={navStyle}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
          onClick={() => setPage("Home")}>
          <LogoMark size={44} />
          <div>
            <div style={{ color: C.gold, fontWeight: 900, fontSize: 18, lineHeight: 1.1,
              fontFamily: "Georgia,serif", letterSpacing: 1 }}>FGI</div>
            <div style={{ color: "#b0c4de", fontSize: 10, letterSpacing: 1.5 }}>FUTURE GUIDANCE INITIATIVE</div>
          </div>
        </div>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}
          className="desktop-nav">
          {NAVLINKS.map(l => (
            <button key={l} onClick={() => setPage(l)}
              style={{ background: "none", border: "none", cursor: "pointer",
                color: page === l ? C.gold : "#cdd8e8",
                fontWeight: page === l ? 700 : 500, fontSize: 14,
                padding: "8px 14px", borderRadius: 8, fontFamily: "inherit",
                transition: "color .2s" }}>
              {l}
            </button>
          ))}
          <button onClick={() => setPage("Donate")}
            style={{ ...btn(C.gold, C.navy), padding: "8px 20px", fontSize: 13, marginLeft: 8 }}>
            Donate Now
          </button>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)}
          style={{ display: "none", background: "none", border: "none",
            color: C.white, fontSize: 28, cursor: "pointer" }}
          className="hamburger">☰</button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: C.navy, padding: "16px 24px 24px" }}>
          {NAVLINKS.map(l => (
            <div key={l} onClick={() => { setPage(l); setOpen(false); }}
              style={{ color: page === l ? C.gold : C.white, padding: "10px 0",
                fontWeight: page === l ? 700 : 400, cursor: "pointer", fontSize: 16,
                borderBottom: `1px solid rgba(255,255,255,.08)` }}>
              {l}
            </div>
          ))}
        </div>
      )}

      <style>{`
        @media(max-width:768px){.desktop-nav{display:none!important}.hamburger{display:block!important}}
      `}</style>
    </nav>
  );
}

// ── Hero Section ──────────────────────────────────────────────
function Hero({ setPage }) {
  const stats = [
    { n: "5,000+", l: "Lives Impacted" },
    { n: "200+",   l: "Mentors" },
    { n: "12",     l: "Programs" },
    { n: "8",      l: "Communities" },
  ];

  return (
    <section style={{
      minHeight: "100vh", position: "relative", overflow: "hidden",
      background: `linear-gradient(135deg, ${C.navy} 0%, ${C.navyL} 45%, #0a4a2e 100%)`,
      display: "flex", alignItems: "center",
    }}>
      {/* Decorative circles */}
      {[[320,80,"rgba(240,165,0,.07)"],[500,300,"rgba(30,122,60,.10)"],[150,500,"rgba(240,165,0,.05)"]].map(([w,t,bg],i) => (
        <div key={i} style={{ position:"absolute", width:w, height:w, borderRadius:"50%",
          background:bg, top:t-w/2, right:-w/3, pointerEvents:"none" }} />
      ))}

      <div style={{ maxWidth:1200, margin:"0 auto", padding:"120px 24px 80px",
        display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center", position:"relative" }}>

        {/* Logo */}
        <div style={{ marginBottom:32, animation:"fadeInDown .8s ease" }}>
          <LogoMark size={90} />
        </div>

        <div style={{ display:"inline-block", background:"rgba(240,165,0,.15)",
          border:"1px solid rgba(240,165,0,.35)", borderRadius:50,
          padding:"6px 20px", color:C.gold, fontSize:13, fontWeight:600,
          letterSpacing:2, marginBottom:24 }}>
          MENTORSHIP · EDUCATION · EMPOWERMENT
        </div>

        <h1 style={{ color:C.white, fontSize:"clamp(2rem,5vw,3.8rem)",
          fontFamily:"Georgia,serif", fontWeight:900, lineHeight:1.15,
          maxWidth:800, marginBottom:24 }}>
          Guiding Minds.{" "}
          <span style={{ color:C.gold }}>Empowering Lives.</span>{" "}
          Building the Future.
        </h1>

        <p style={{ color:"#b0c4de", fontSize:"clamp(1rem,2vw,1.2rem)",
          maxWidth:620, lineHeight:1.7, marginBottom:44 }}>
          Future Guidance Initiative is a non-profit dedicated to education,
          mentorship, humanitarian aid, and community development for a
          brighter tomorrow.
        </p>

        <div style={{ display:"flex", gap:16, flexWrap:"wrap", justifyContent:"center", marginBottom:64 }}>
          <button onClick={() => setPage("AI Mentor")}
            style={btn(C.gold, C.navy)}>🎓 Get Mentorship</button>
          <button onClick={() => setPage("Donate")}
            style={btn("transparent", C.white, `2px solid ${C.white}`)}>❤️ Support Our Mission</button>
          <button onClick={() => setPage("Volunteer")}
            style={btn(C.green, C.white)}>🤝 Become a Volunteer</button>
        </div>

        {/* Stats bar */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)",
          gap:24, background:"rgba(255,255,255,.07)", backdropFilter:"blur(10px)",
          border:"1px solid rgba(255,255,255,.12)", borderRadius:20, padding:"28px 40px",
          width:"100%", maxWidth:720 }}>
          {stats.map(({n,l}) => (
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ color:C.gold, fontSize:"1.9rem", fontWeight:900, fontFamily:"Georgia,serif" }}>{n}</div>
              <div style={{ color:"#b0c4de", fontSize:12, marginTop:4, letterSpacing:.5 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`@keyframes fadeInDown{from{opacity:0;transform:translateY(-20px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}

// ── Programs Section ──────────────────────────────────────────
const PROGRAMS = [
  { icon:"📚", title:"Education & Scholarships", color:C.navy,
    desc:"Academic guidance, scholarships, and student mentorship to ensure no talent is left behind." },
  { icon:"🏥", title:"Health Awareness", color:C.green,
    desc:"Community health campaigns, medical support, and wellness resources for underserved families." },
  { icon:"🍲", title:"Food & Humanitarian Aid", color:"#B45309",
    desc:"Nutritional support, food packages, and emergency relief for vulnerable households." },
  { icon:"👶", title:"Orphan Care & Welfare", color:"#7C3AED",
    desc:"Dedicated support, shelter, education, and emotional care for orphaned children." },
  { icon:"⚙️", title:"Career & Skills Dev.", color:C.navyL,
    desc:"Vocational training, career mentorship, and skill-building programs for youth." },
  { icon:"🕊️", title:"Prison Rehabilitation", color:"#64748B",
    desc:"Visitation programs, rehabilitation support, and reintegration assistance for incarcerated individuals." },
];

function Programs({ setPage }) {
  return (
    <section style={{ background:C.offW, padding:"80px 24px" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <SectionHead tag="OUR PROGRAMS" title="What We Do" sub="Six pillars of impact — each a commitment to a dignified, empowered life." />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:24 }}>
          {PROGRAMS.map(p => (
            <div key={p.title} style={{ ...card, borderTop:`4px solid ${p.color}` }}
              onMouseEnter={e => { e.currentTarget.style.transform="translateY(-6px)"; e.currentTarget.style.boxShadow="0 12px 36px rgba(13,43,78,.18)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow=card.boxShadow; }}>
              <div style={{ fontSize:40, marginBottom:16 }}>{p.icon}</div>
              <h3 style={{ color:p.color, fontFamily:"Georgia,serif", fontSize:18, marginBottom:10 }}>{p.title}</h3>
              <p style={{ color:C.muted, fontSize:14, lineHeight:1.7 }}>{p.desc}</p>
              <button onClick={() => setPage("Programs")}
                style={{ ...btn(p.color), padding:"8px 20px", fontSize:13, marginTop:18 }}>
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── AI Mentor Chat ────────────────────────────────────────────
function AIMentor() {
  const [msgs, setMsgs] = useState([
    { role:"assistant", content:"Assalamu Alaikum! I'm your FGI AI Mentor — here to guide you on education, career, personal development, and life decisions. How can I support you today? 🌟" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [msgs]);

  async function send() {
    if (!input.trim() || loading) return;
    const userMsg = { role:"user", content: input.trim() };
    const newMsgs = [...msgs, userMsg];
    setMsgs(newMsgs);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({
          model:"claude-sonnet-4-6",
          max_tokens:1000,
          system:`You are the FGI AI Mentor — a warm, encouraging, professional mentor representing Future Guidance Initiative (FGI), a non-profit focused on education, mentorship, humanitarian aid, and community development. You help users with:
- Education advice and study strategies
- Career guidance and planning
- Personal development and life decisions
- Information about FGI programs

Personality: Empathetic, motivating, Islamic-values-aligned (but welcoming to all), concise yet thorough. Use occasional relevant emojis. Always encourage users and remind them of their potential. If asked about specific FGI services, mention mentorship, scholarships, health programs, and volunteer opportunities.`,
          messages: newMsgs.map(m => ({ role:m.role, content:m.content }))
        })
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "I'm here to help — please try again.";
      setMsgs(prev => [...prev, { role:"assistant", content:reply }]);
    } catch {
      setMsgs(prev => [...prev, { role:"assistant", content:"Sorry, I had a connection issue. Please try again in a moment." }]);
    }
    setLoading(false);
  }

  return (
    <section style={{ background:`linear-gradient(135deg,${C.navy},${C.navyL})`, minHeight:"100vh", padding:"100px 24px 60px" }}>
      <div style={{ maxWidth:800, margin:"0 auto" }}>
        {/* Header */}
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ width:72, height:72, borderRadius:"50%", background:`linear-gradient(135deg,${C.gold},${C.goldL})`,
            display:"flex", alignItems:"center", justifyContent:"center", fontSize:32,
            margin:"0 auto 16px", boxShadow:`0 0 0 6px rgba(240,165,0,.2)` }}>🤖</div>
          <h2 style={{ color:C.white, fontFamily:"Georgia,serif", fontSize:28, marginBottom:8 }}>FGI AI Mentor</h2>
          <p style={{ color:"#b0c4de", fontSize:15 }}>Your 24/7 guide for education, career & personal growth</p>
          <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:"rgba(39,168,79,.2)",
            border:"1px solid rgba(39,168,79,.4)", borderRadius:50, padding:"4px 14px",
            color:C.greenL, fontSize:12, marginTop:8 }}>
            <span style={{ width:6, height:6, background:C.greenL, borderRadius:"50%", display:"inline-block" }}></span>
            Online — Powered by Claude AI
          </div>
        </div>

        {/* Chat window */}
        <div style={{ background:"rgba(255,255,255,.05)", backdropFilter:"blur(12px)",
          border:"1px solid rgba(255,255,255,.1)", borderRadius:24, overflow:"hidden" }}>
          <div style={{ height:420, overflowY:"auto", padding:"24px 24px 0" }}>
            {msgs.map((m, i) => (
              <div key={i} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start", marginBottom:16 }}>
                {m.role==="assistant" && (
                  <div style={{ width:32, height:32, borderRadius:"50%", background:`linear-gradient(135deg,${C.gold},${C.goldL})`,
                    display:"flex", alignItems:"center", justifyContent:"center", fontSize:16,
                    flexShrink:0, marginRight:10, marginTop:4 }}>🤖</div>
                )}
                <div style={{
                  maxWidth:"72%", padding:"12px 16px", borderRadius:18,
                  background: m.role==="user" ? `linear-gradient(135deg,${C.gold},${C.goldL})` : "rgba(255,255,255,.1)",
                  color: m.role==="user" ? C.navy : C.white,
                  fontSize:14, lineHeight:1.65,
                  borderBottomRightRadius: m.role==="user" ? 4 : 18,
                  borderBottomLeftRadius: m.role==="assistant" ? 4 : 18,
                }}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display:"flex", justifyContent:"flex-start", marginBottom:16 }}>
                <div style={{ width:32, height:32, borderRadius:"50%", background:`linear-gradient(135deg,${C.gold},${C.goldL})`,
                  display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, marginRight:10 }}>🤖</div>
                <div style={{ background:"rgba(255,255,255,.1)", borderRadius:18, borderBottomLeftRadius:4,
                  padding:"12px 20px", color:"#b0c4de", fontSize:14 }}>
                  <span style={{ animation:"pulse 1s infinite" }}>Thinking…</span>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <div style={{ padding:20, borderTop:"1px solid rgba(255,255,255,.08)", display:"flex", gap:12 }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key==="Enter" && send()}
              placeholder="Ask about education, career, scholarships…"
              style={{ flex:1, background:"rgba(255,255,255,.08)", border:"1px solid rgba(255,255,255,.15)",
                borderRadius:50, padding:"12px 20px", color:C.white, fontSize:14,
                outline:"none", fontFamily:"inherit" }}
            />
            <button onClick={send} disabled={loading}
              style={{ ...btn(C.gold, C.navy), padding:"12px 22px", opacity:loading?.6:1 }}>
              Send
            </button>
          </div>
        </div>

        {/* Quick prompts */}
        <div style={{ marginTop:20, display:"flex", gap:10, flexWrap:"wrap", justifyContent:"center" }}>
          {["How do I improve my grades?","Career advice for medicine","FGI scholarship info","Study tips for exams"].map(q => (
            <button key={q} onClick={() => { setInput(q); }}
              style={{ background:"rgba(255,255,255,.08)", border:"1px solid rgba(255,255,255,.15)",
                borderRadius:50, padding:"8px 16px", color:"#b0c4de", fontSize:13,
                cursor:"pointer", fontFamily:"inherit" }}>
              {q}
            </button>
          ))}
        </div>
      </div>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
    </section>
  );
}

// ── Mentors Section ───────────────────────────────────────────
const MENTORS = [
  { name:"Dr. Amina Hassan", role:"Education & Career Mentor", expertise:["Medicine","Study Skills","Career Planning"],
    avatar:"👩‍⚕️", availability:"Mon–Wed", rating:4.9 },
  { name:"Engr. Yusuf Musa", role:"Technology & Engineering", expertise:["Software Dev","STEM","Youth Leadership"],
    avatar:"👨‍💻", availability:"Tue–Thu", rating:4.8 },
  { name:"Hajiya Fatima Garba", role:"Women Empowerment", expertise:["Entrepreneurship","Finance","Counseling"],
    avatar:"👩‍💼", availability:"Wed–Fri", rating:5.0 },
  { name:"Prof. Ibrahim Sule", role:"Academic Research Mentor", expertise:["PhD Guidance","Research Methods","Publishing"],
    avatar:"👨‍🏫", availability:"Sat–Sun", rating:4.7 },
];

function Mentors({ setPage }) {
  return (
    <section style={{ padding:"80px 24px", background:C.white }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <SectionHead tag="HUMAN MENTORS" title="Meet Our Mentors" sub="Real people. Real guidance. Dedicated professionals who give their time to lift others." />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:24 }}>
          {MENTORS.map(m => (
            <div key={m.name} style={{ ...card, textAlign:"center" }}
              onMouseEnter={e => { e.currentTarget.style.transform="translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform="none"; }}>
              <div style={{ fontSize:56, marginBottom:12 }}>{m.avatar}</div>
              <div style={{ display:"inline-block", background:`${C.greenL}20`, color:C.green,
                borderRadius:50, padding:"3px 12px", fontSize:12, fontWeight:600, marginBottom:12 }}>
                ⭐ {m.rating}
              </div>
              <h3 style={{ color:C.navy, fontFamily:"Georgia,serif", fontSize:17, marginBottom:4 }}>{m.name}</h3>
              <p style={{ color:C.green, fontSize:13, fontWeight:600, marginBottom:12 }}>{m.role}</p>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6, justifyContent:"center", marginBottom:16 }}>
                {m.expertise.map(e => (
                  <span key={e} style={{ background:`${C.navy}12`, color:C.navy,
                    borderRadius:50, padding:"3px 10px", fontSize:11 }}>{e}</span>
                ))}
              </div>
              <p style={{ color:C.muted, fontSize:12, marginBottom:16 }}>🕐 Available: {m.availability}</p>
              <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
                <button onClick={() => setPage("AI Mentor")}
                  style={{ ...btn(C.navy), padding:"8px 16px", fontSize:13 }}>Start Chat</button>
                <button style={{ ...btn("transparent", C.green, `2px solid ${C.green}`), padding:"8px 16px", fontSize:13 }}>
                  WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Donate Section ────────────────────────────────────────────
function Donate() {
  const [amount, setAmount] = useState(50);
  const [custom, setCustom] = useState("");
  const [type, setType] = useState("one-time");
  const [program, setProgram] = useState("General");
  const [done, setDone] = useState(false);

  const presets = [10, 25, 50, 100, 250, 500];

  return (
    <section style={{ background:`linear-gradient(135deg,${C.navy},${C.navyL})`, minHeight:"100vh", padding:"100px 24px 60px" }}>
      <div style={{ maxWidth:720, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:40 }}>
          <div style={{ fontSize:56, marginBottom:16 }}>❤️</div>
          <h2 style={{ color:C.white, fontFamily:"Georgia,serif", fontSize:32, marginBottom:12 }}>Support Our Mission</h2>
          <p style={{ color:"#b0c4de", fontSize:16, lineHeight:1.7 }}>
            Every donation funds education, feeds families, and shapes futures.
            Your generosity is a sadaqah that keeps giving.
          </p>
        </div>

        {done ? (
          <div style={{ ...card, textAlign:"center", padding:60 }}>
            <div style={{ fontSize:64, marginBottom:20 }}>🎉</div>
            <h3 style={{ color:C.green, fontFamily:"Georgia,serif", fontSize:24, marginBottom:12 }}>JazakAllahu Khairan!</h3>
            <p style={{ color:C.muted, lineHeight:1.7 }}>Your donation of <strong>${custom || amount}</strong> to <strong>{program}</strong> has been recorded. We'll send a confirmation to your email. May Allah reward you abundantly.</p>
            <button onClick={() => setDone(false)}
              style={{ ...btn(C.navy), marginTop:24 }}>Donate Again</button>
          </div>
        ) : (
          <div style={card}>
            {/* Type toggle */}
            <div style={{ display:"flex", background:"#f0f4f8", borderRadius:50, padding:4, marginBottom:28 }}>
              {["one-time","monthly"].map(t => (
                <button key={t} onClick={() => setType(t)}
                  style={{ flex:1, border:"none", borderRadius:50, padding:"10px",
                    background:type===t ? C.navy : "transparent",
                    color:type===t ? C.white : C.muted,
                    fontWeight:700, fontSize:14, cursor:"pointer", fontFamily:"inherit",
                    transition:"all .2s" }}>
                  {t === "one-time" ? "One-time Donation" : "Monthly Giving"}
                </button>
              ))}
            </div>

            {/* Program select */}
            <div style={{ marginBottom:24 }}>
              <label style={{ color:C.navy, fontWeight:700, fontSize:14, display:"block", marginBottom:10 }}>
                Where should your donation go?
              </label>
              <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
                {["General","Education","Food Aid","Orphan Care","Health","Scholarships"].map(pr => (
                  <button key={pr} onClick={() => setProgram(pr)}
                    style={{ border:`2px solid ${program===pr ? C.navy : C.border}`,
                      background:program===pr ? C.navy : "transparent",
                      color:program===pr ? C.white : C.muted,
                      borderRadius:50, padding:"6px 16px", fontSize:13,
                      cursor:"pointer", fontFamily:"inherit", transition:"all .2s" }}>
                    {pr}
                  </button>
                ))}
              </div>
            </div>

            {/* Amount presets */}
            <div style={{ marginBottom:20 }}>
              <label style={{ color:C.navy, fontWeight:700, fontSize:14, display:"block", marginBottom:10 }}>
                Choose an amount (USD)
              </label>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:16 }}>
                {presets.map(p => (
                  <button key={p} onClick={() => { setAmount(p); setCustom(""); }}
                    style={{ border:`2px solid ${amount===p && !custom ? C.gold : C.border}`,
                      background:amount===p && !custom ? `${C.gold}20` : "transparent",
                      color:amount===p && !custom ? C.navy : C.muted,
                      borderRadius:12, padding:"14px", fontSize:18, fontWeight:700,
                      cursor:"pointer", fontFamily:"inherit", transition:"all .2s" }}>
                    ${p}
                  </button>
                ))}
              </div>
              <input
                type="number" placeholder="Custom amount"
                value={custom}
                onChange={e => { setCustom(e.target.value); setAmount(0); }}
                style={{ width:"100%", border:`2px solid ${custom ? C.gold : C.border}`,
                  borderRadius:12, padding:"12px 16px", fontSize:16, color:C.text,
                  fontFamily:"inherit", outline:"none", boxSizing:"border-box" }}
              />
            </div>

            {/* Impact preview */}
            <div style={{ background:`${C.gold}12`, border:`1px solid ${C.gold}40`,
              borderRadius:12, padding:"14px 18px", marginBottom:24 }}>
              <p style={{ color:C.navy, fontSize:14, margin:0 }}>
                💡 <strong>${custom || amount}</strong> can{" "}
                {(custom || amount) >= 100 ? "fund a student's school supplies for a term" :
                  (custom || amount) >= 50 ? "provide food packages for a family for a week" :
                  "support a health awareness session"}.
              </p>
            </div>

            <button onClick={() => setDone(true)}
              style={{ ...btn(C.gold, C.navy), width:"100%", fontSize:17, padding:"16px" }}>
              Donate ${custom || amount} {type === "monthly" ? "/ month" : ""} →
            </button>

            <p style={{ color:C.muted, fontSize:12, textAlign:"center", marginTop:14 }}>
              🔒 Secure & transparent. Zakat-eligible programs available.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

// ── About Page ────────────────────────────────────────────────
function About() {
  const values = [
    { icon:"🎓", t:"Education First", d:"We believe knowledge is the most powerful tool for transformation." },
    { icon:"🤲", t:"Compassion", d:"Every program is rooted in empathy, dignity, and genuine care." },
    { icon:"🌱", t:"Sustainable Growth", d:"We build lasting change, not temporary fixes." },
    { icon:"🔍", t:"Transparency", d:"We are accountable to our donors, beneficiaries, and community." },
  ];

  return (
    <section style={{ paddingTop:80 }}>
      {/* Hero */}
      <div style={{ background:`linear-gradient(135deg,${C.navy},${C.navyL})`, padding:"80px 24px", textAlign:"center" }}>
        <LogoMark size={80} />
        <h1 style={{ color:C.white, fontFamily:"Georgia,serif", fontSize:36, marginTop:24, marginBottom:16 }}>
          About Future Guidance Initiative
        </h1>
        <p style={{ color:"#b0c4de", fontSize:16, maxWidth:600, margin:"0 auto", lineHeight:1.8 }}>
          Founded on the belief that every person deserves guidance, opportunity, and a path to a dignified life.
        </p>
      </div>

      {/* Mission / Vision */}
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"60px 24px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:24, marginBottom:60 }}>
          {[
            { icon:"🎯", title:"Our Mission", color:C.navy,
              text:"To guide, empower, and support individuals through education, mentorship, and humanitarian services." },
            { icon:"🌅", title:"Our Vision", color:C.green,
              text:"To build a knowledgeable, empowered, and successful generation — one community at a time." },
            { icon:"💎", title:"Our Promise", color:"#B45309",
              text:"Every resource entrusted to us is used with integrity, accountability, and maximum impact." },
          ].map(b => (
            <div key={b.title} style={{ ...card, borderLeft:`5px solid ${b.color}`, padding:"32px 28px" }}>
              <div style={{ fontSize:40, marginBottom:16 }}>{b.icon}</div>
              <h3 style={{ color:b.color, fontFamily:"Georgia,serif", fontSize:20, marginBottom:12 }}>{b.title}</h3>
              <p style={{ color:C.muted, lineHeight:1.7 }}>{b.text}</p>
            </div>
          ))}
        </div>

        {/* Core values */}
        <SectionHead tag="CORE VALUES" title="What We Stand For" sub="" />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:20 }}>
          {values.map(v => (
            <div key={v.t} style={{ ...card, textAlign:"center" }}>
              <div style={{ fontSize:40, marginBottom:12 }}>{v.icon}</div>
              <h4 style={{ color:C.navy, fontFamily:"Georgia,serif", marginBottom:10 }}>{v.t}</h4>
              <p style={{ color:C.muted, fontSize:14, lineHeight:1.65 }}>{v.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Contact Page ──────────────────────────────────────────────
function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", subject:"", message:"" });

  return (
    <section style={{ paddingTop:80 }}>
      <div style={{ background:`linear-gradient(135deg,${C.navy},${C.navyL})`, padding:"60px 24px", textAlign:"center" }}>
        <h1 style={{ color:C.white, fontFamily:"Georgia,serif", fontSize:36, marginBottom:12 }}>Get In Touch</h1>
        <p style={{ color:"#b0c4de", fontSize:16 }}>We're here to listen, guide, and support you.</p>
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"60px 24px",
        display:"grid", gridTemplateColumns:"1fr 1.5fr", gap:40 }}>
        {/* Info */}
        <div>
          <h3 style={{ color:C.navy, fontFamily:"Georgia,serif", fontSize:22, marginBottom:24 }}>Contact Information</h3>
          {[
            { icon:"📧", label:"Email", val:"info@futureguidance.org" },
            { icon:"📞", label:"Phone", val:"+234 800 FGI HELP" },
            { icon:"📍", label:"Location", val:"Nigeria (Serving Communities Nationwide)" },
            { icon:"🕐", label:"Hours", val:"Mon–Fri: 8am–6pm | Sat: 9am–2pm" },
          ].map(c => (
            <div key={c.label} style={{ display:"flex", gap:16, marginBottom:20 }}>
              <div style={{ width:44, height:44, borderRadius:12, background:`${C.navy}12`,
                display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>
                {c.icon}
              </div>
              <div>
                <div style={{ color:C.navy, fontWeight:700, fontSize:13, marginBottom:2 }}>{c.label}</div>
                <div style={{ color:C.muted, fontSize:14 }}>{c.val}</div>
              </div>
            </div>
          ))}

          <div style={{ marginTop:32 }}>
            <h4 style={{ color:C.navy, marginBottom:16 }}>Follow Us</h4>
            <div style={{ display:"flex", gap:12 }}>
              {["𝕏","f","in","▶"].map(s => (
                <button key={s} style={{ width:40, height:40, borderRadius:10,
                  background:C.navy, color:C.white, border:"none",
                  fontSize:16, cursor:"pointer", fontWeight:700 }}>{s}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div style={card}>
          {sent ? (
            <div style={{ textAlign:"center", padding:40 }}>
              <div style={{ fontSize:56, marginBottom:16 }}>✅</div>
              <h3 style={{ color:C.green, fontFamily:"Georgia,serif" }}>Message Sent!</h3>
              <p style={{ color:C.muted }}>We'll get back to you within 24–48 hours, in sha Allah.</p>
              <button onClick={() => setSent(false)} style={{ ...btn(C.navy), marginTop:20 }}>Send Another</button>
            </div>
          ) : (
            <>
              <h3 style={{ color:C.navy, fontFamily:"Georgia,serif", marginBottom:24 }}>Send a Message</h3>
              {[
                { key:"name", label:"Full Name", type:"text", ph:"Your full name" },
                { key:"email", label:"Email Address", type:"email", ph:"your@email.com" },
                { key:"subject", label:"Subject", type:"text", ph:"How can we help?" },
              ].map(f => (
                <div key={f.key} style={{ marginBottom:16 }}>
                  <label style={{ color:C.navy, fontWeight:700, fontSize:13, display:"block", marginBottom:6 }}>{f.label}</label>
                  <input type={f.type} placeholder={f.ph} value={form[f.key]}
                    onChange={e => setForm(p => ({...p,[f.key]:e.target.value}))}
                    style={{ width:"100%", border:`2px solid ${C.border}`, borderRadius:10,
                      padding:"10px 14px", fontSize:14, fontFamily:"inherit",
                      outline:"none", boxSizing:"border-box", color:C.text }} />
                </div>
              ))}
              <div style={{ marginBottom:20 }}>
                <label style={{ color:C.navy, fontWeight:700, fontSize:13, display:"block", marginBottom:6 }}>Message</label>
                <textarea rows={5} placeholder="Tell us how we can help…"
                  value={form.message}
                  onChange={e => setForm(p => ({...p,message:e.target.value}))}
                  style={{ width:"100%", border:`2px solid ${C.border}`, borderRadius:10,
                    padding:"10px 14px", fontSize:14, fontFamily:"inherit",
                    outline:"none", resize:"vertical", boxSizing:"border-box", color:C.text }} />
              </div>
              <button onClick={() => setSent(true)} style={{ ...btn(C.navy), width:"100%", fontSize:16, padding:"14px" }}>
                Send Message →
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

// ── Volunteer Page ────────────────────────────────────────────
function Volunteer() {
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", phone:"", area:"", skills:"", availability:"" });
  const areas = ["Education & Tutoring","Health Outreach","Food Distribution","Orphan Care","Prison Visits","Admin & IT","Fundraising","Media & Communications"];

  return (
    <section style={{ paddingTop:80 }}>
      <div style={{ background:`linear-gradient(135deg,${C.green},#0a4a2e)`, padding:"60px 24px", textAlign:"center" }}>
        <h1 style={{ color:C.white, fontFamily:"Georgia,serif", fontSize:36, marginBottom:12 }}>Become a Volunteer</h1>
        <p style={{ color:"rgba(255,255,255,.8)", fontSize:16 }}>
          Give your time, share your skills, transform lives. Every hour matters.
        </p>
      </div>
      <div style={{ maxWidth:720, margin:"0 auto", padding:"60px 24px" }}>
        {done ? (
          <div style={{ ...card, textAlign:"center", padding:60 }}>
            <div style={{ fontSize:64, marginBottom:20 }}>🌟</div>
            <h3 style={{ color:C.green, fontFamily:"Georgia,serif", fontSize:24, marginBottom:12 }}>Application Received!</h3>
            <p style={{ color:C.muted, lineHeight:1.7 }}>JazakAllahu Khairan for volunteering, {form.name}! Our team will reach out within 3–5 business days to discuss your role.</p>
            <button onClick={() => setDone(false)} style={{ ...btn(C.green), marginTop:24 }}>Apply Again</button>
          </div>
        ) : (
          <div style={card}>
            <h3 style={{ color:C.navy, fontFamily:"Georgia,serif", marginBottom:24 }}>Volunteer Application</h3>
            {[
              { key:"name", label:"Full Name", type:"text", ph:"Your full name" },
              { key:"email", label:"Email", type:"email", ph:"your@email.com" },
              { key:"phone", label:"Phone / WhatsApp", type:"tel", ph:"+234…" },
              { key:"skills", label:"Your Skills", type:"text", ph:"e.g. teaching, coding, healthcare…" },
            ].map(f => (
              <div key={f.key} style={{ marginBottom:16 }}>
                <label style={{ color:C.navy, fontWeight:700, fontSize:13, display:"block", marginBottom:6 }}>{f.label}</label>
                <input type={f.type} placeholder={f.ph} value={form[f.key]}
                  onChange={e => setForm(p => ({...p,[f.key]:e.target.value}))}
                  style={{ width:"100%", border:`2px solid ${C.border}`, borderRadius:10,
                    padding:"10px 14px", fontSize:14, fontFamily:"inherit",
                    outline:"none", boxSizing:"border-box", color:C.text }} />
              </div>
            ))}

            <div style={{ marginBottom:16 }}>
              <label style={{ color:C.navy, fontWeight:700, fontSize:13, display:"block", marginBottom:10 }}>Area of Interest</label>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {areas.map(a => (
                  <button key={a} onClick={() => setForm(p => ({...p,area:a}))}
                    style={{ border:`2px solid ${form.area===a ? C.green : C.border}`,
                      background:form.area===a ? `${C.green}15` : "transparent",
                      color:form.area===a ? C.green : C.muted,
                      borderRadius:50, padding:"6px 14px", fontSize:12,
                      cursor:"pointer", fontFamily:"inherit", transition:"all .2s" }}>
                    {a}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom:24 }}>
              <label style={{ color:C.navy, fontWeight:700, fontSize:13, display:"block", marginBottom:6 }}>Availability</label>
              <select value={form.availability} onChange={e => setForm(p => ({...p,availability:e.target.value}))}
                style={{ width:"100%", border:`2px solid ${C.border}`, borderRadius:10,
                  padding:"10px 14px", fontSize:14, fontFamily:"inherit", color:C.text, background:C.white }}>
                <option value="">Select availability</option>
                <option>Weekdays</option><option>Weekends</option><option>Both</option><option>Flexible</option>
              </select>
            </div>

            <button onClick={() => setDone(true)} style={{ ...btn(C.green), width:"100%", fontSize:16, padding:"14px" }}>
              Submit Application →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

// ── Success Stories / Blog ────────────────────────────────────
const STORIES = [
  { name:"Aisha Muhammad", loc:"Kano, Nigeria", quote:"FGI's scholarship changed my life. I'm now a medical student because someone believed in me.",
    program:"Education", avatar:"👩‍🎓" },
  { name:"Ibrahim Yusuf", loc:"Abuja, Nigeria", quote:"The career mentorship helped me land my first tech job. I went from no hope to a future.",
    program:"Career Dev.", avatar:"👨‍💻" },
  { name:"Fatima's Family", loc:"Sokoto, Nigeria", quote:"During our hardest time, FGI's food support kept our children fed. May Allah bless them.",
    program:"Food Aid", avatar:"👨‍👩‍👧" },
];

function Stories() {
  return (
    <section style={{ padding:"80px 24px", background:C.offW }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <SectionHead tag="SUCCESS STORIES" title="Lives Transformed" sub="Every story is a testament to what happens when a community comes together." />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:24 }}>
          {STORIES.map(s => (
            <div key={s.name} style={{ ...card, position:"relative" }}>
              <div style={{ color:C.gold, fontSize:48, lineHeight:1, marginBottom:12, fontFamily:"Georgia,serif" }}>"</div>
              <p style={{ color:C.text, fontSize:15, lineHeight:1.75, fontStyle:"italic", marginBottom:24 }}>{s.quote}</p>
              <div style={{ display:"flex", alignItems:"center", gap:14, borderTop:`1px solid ${C.border}`, paddingTop:16 }}>
                <div style={{ fontSize:36 }}>{s.avatar}</div>
                <div>
                  <div style={{ color:C.navy, fontWeight:700, fontSize:15 }}>{s.name}</div>
                  <div style={{ color:C.muted, fontSize:12 }}>{s.loc}</div>
                </div>
                <div style={{ marginLeft:"auto", background:`${C.green}15`, color:C.green,
                  borderRadius:50, padding:"4px 12px", fontSize:11, fontWeight:600 }}>
                  {s.program}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Shared helpers ────────────────────────────────────────────
function SectionHead({ tag, title, sub }) {
  return (
    <div style={{ textAlign:"center", marginBottom:52 }}>
      <div style={{ display:"inline-block", background:`${C.green}15`, color:C.green,
        borderRadius:50, padding:"5px 18px", fontSize:12, fontWeight:700,
        letterSpacing:2, marginBottom:16 }}>{tag}</div>
      <h2 style={{ color:C.navy, fontFamily:"Georgia,serif", fontSize:"clamp(1.6rem,3vw,2.4rem)",
        marginBottom:14 }}>{title}</h2>
      {sub && <p style={{ color:C.muted, maxWidth:560, margin:"0 auto", lineHeight:1.7 }}>{sub}</p>}
    </div>
  );
}

// ── Footer ────────────────────────────────────────────────────
function Footer({ setPage }) {
  return (
    <footer style={{ background:C.navy, color:"#b0c4de", padding:"60px 24px 32px" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:40, marginBottom:48 }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
              <LogoMark size={48} />
              <div>
                <div style={{ color:C.gold, fontWeight:900, fontFamily:"Georgia,serif" }}>FGI</div>
                <div style={{ fontSize:10, color:"#7a94b4", letterSpacing:1 }}>FUTURE GUIDANCE INITIATIVE</div>
              </div>
            </div>
            <p style={{ fontSize:14, lineHeight:1.7 }}>Mentorship · Education · Empowerment<br/>Building the future, one life at a time.</p>
          </div>

          {[
            { title:"Programs", links:["Education","Health","Food Aid","Orphan Care","Career Dev","Prison Rehab"] },
            { title:"Get Involved", links:["Volunteer","Donate","Partner with Us","Become a Mentor","Newsletter"] },
            { title:"Organization", links:["About Us","Our Team","Transparency","Blog","Contact"] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ color:C.white, fontWeight:700, marginBottom:16, fontSize:15 }}>{col.title}</h4>
              {col.links.map(l => (
                <div key={l} onClick={() => {}}
                  style={{ cursor:"pointer", padding:"4px 0", fontSize:14, transition:"color .2s" }}
                  onMouseEnter={e => e.target.style.color=C.gold}
                  onMouseLeave={e => e.target.style.color="#b0c4de"}>
                  {l}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop:"1px solid rgba(255,255,255,.08)", paddingTop:24,
          display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:12, alignItems:"center" }}>
          <p style={{ fontSize:13, margin:0 }}>© 2026 Future Guidance Initiative. All rights reserved.</p>
          <div style={{ display:"flex", gap:16, fontSize:13 }}>
            <span style={{ cursor:"pointer" }}>Privacy Policy</span>
            <span style={{ cursor:"pointer" }}>Terms of Use</span>
            <span style={{ cursor:"pointer" }}>Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── WhatsApp Floating Button ──────────────────────────────────
function WAButton() {
  return (
    <a href="https://wa.me/2348000000000" target="_blank" rel="noopener noreferrer"
      style={{ position:"fixed", bottom:28, right:28, zIndex:999,
        width:56, height:56, borderRadius:"50%",
        background:"#25D366", boxShadow:"0 4px 20px rgba(37,211,102,.5)",
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize:28, textDecoration:"none", transition:"transform .2s" }}
      onMouseEnter={e => e.currentTarget.style.transform="scale(1.12)"}
      onMouseLeave={e => e.currentTarget.style.transform="none"}>
      💬
    </a>
  );
}

// ── Newsletter Bar ────────────────────────────────────────────
function Newsletter() {
  const [email, setEmail] = useState("");
  const [sub, setSub] = useState(false);
  return (
    <section style={{ background:`linear-gradient(90deg,${C.green},${C.greenL})`, padding:"52px 24px", textAlign:"center" }}>
      <h3 style={{ color:C.white, fontFamily:"Georgia,serif", fontSize:24, marginBottom:8 }}>Stay Connected with FGI</h3>
      <p style={{ color:"rgba(255,255,255,.8)", marginBottom:24 }}>Get updates on programs, events, and success stories.</p>
      {sub ? (
        <p style={{ color:C.white, fontWeight:700, fontSize:18 }}>✅ Subscribed! JazakAllahu Khairan.</p>
      ) : (
        <div style={{ display:"flex", maxWidth:480, margin:"0 auto", gap:12 }}>
          <input value={email} onChange={e => setEmail(e.target.value)}
            placeholder="Your email address"
            style={{ flex:1, border:"2px solid rgba(255,255,255,.4)", borderRadius:50,
              padding:"12px 20px", background:"rgba(255,255,255,.15)",
              color:C.white, fontSize:14, fontFamily:"inherit", outline:"none" }} />
          <button onClick={() => setSub(true)}
            style={{ ...btn(C.white, C.green), whiteSpace:"nowrap" }}>Subscribe</button>
        </div>
      )}
    </section>
  );
}

// ── Main App ──────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("Home");

  const renderPage = () => {
    switch(page) {
      case "Home": return (
        <>
          <Hero setPage={setPage} />
          <Programs setPage={setPage} />
          <Stories />
          <Mentors setPage={setPage} />
          <Newsletter />
        </>
      );
      case "About": return <About />;
      case "Programs": return (
        <section style={{ paddingTop:80 }}>
          <div style={{ background:`linear-gradient(135deg,${C.navy},${C.navyL})`, padding:"60px 24px", textAlign:"center" }}>
            <h1 style={{ color:C.white, fontFamily:"Georgia,serif", fontSize:36, marginBottom:12 }}>Our Programs</h1>
            <p style={{ color:"#b0c4de", fontSize:16 }}>Six pillars of community transformation.</p>
          </div>
          <Programs setPage={setPage} />
          <Newsletter />
        </section>
      );
      case "Mentors": return (
        <section style={{ paddingTop:80 }}>
          <div style={{ background:`linear-gradient(135deg,${C.navy},${C.navyL})`, padding:"60px 24px", textAlign:"center" }}>
            <h1 style={{ color:C.white, fontFamily:"Georgia,serif", fontSize:36, marginBottom:12 }}>Our Mentors</h1>
            <p style={{ color:"#b0c4de", fontSize:16 }}>Real people committed to your growth.</p>
          </div>
          <Mentors setPage={setPage} />
        </section>
      );
      case "AI Mentor": return <AIMentor />;
      case "Donate": return <Donate />;
      case "Contact": return <Contact />;
      case "Volunteer": return <Volunteer />;
      default: return (
        <>
          <Hero setPage={setPage} />
          <Programs setPage={setPage} />
          <Stories />
          <Mentors setPage={setPage} />
          <Newsletter />
        </>
      );
    }
  };

  return (
    <div style={{ fontFamily:"'Segoe UI',system-ui,sans-serif", minHeight:"100vh" }}>
      <Navbar page={page} setPage={setPage} />
      <main>{renderPage()}</main>
      <Footer setPage={setPage} />
      <WAButton />
    </div>
  );
}
