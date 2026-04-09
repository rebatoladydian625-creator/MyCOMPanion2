import { useState, useEffect, useMemo, useRef } from "react";
import { Home, Smile, Calendar, CheckCircle2, Bell, Sparkles, Trophy, Plus, Trash2, LogOut, Mail, Edit2, Loader2, Brain, User, Camera } from "lucide-react";

/* ─── Color Tokens ─── */
const light = {
  bg: "#F2F2F7", card: "#FFFFFF", text: "#1C1C1E", subtext: "#8E8E93",
  blue: "#007AFF", green: "#34C759", red: "#FF3B30", orange: "#FF9500", purple: "#AF52DE",
  border: "#E5E7EB", divider: "#F2F2F7", inputBg: "#FFFFFF",
};
const dark = {
  bg: "#000000", card: "#1C1C1E", text: "#FFFFFF", subtext: "#636366",
  blue: "#0A84FF", green: "#30D158", red: "#FF453A", orange: "#FF9F0A", purple: "#BF5AF2",
  border: "#38383A", divider: "#2C2C2E", inputBg: "#2C2C2E",
};

/* ─── Loading Screen ─── */
function LoadingScreen({ onComplete }) {
  const [fading, setFading] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 2500);
    const t2 = setTimeout(onComplete, 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  return (
    <div style={{ position:"fixed",inset:0,backgroundColor:light.bg,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",zIndex:50,transition:"opacity 0.4s",opacity:fading?0:1 }}>
      <div style={{ width:64,height:64,border:`4px solid ${light.blue}`,borderTopColor:"transparent",borderRadius:"50%",animation:"spin 0.8s linear infinite",marginBottom:32 }} />
      <h1 style={{ fontSize:24,fontWeight:600,color:light.text,animation:"fadeIn 0.4s ease both" }}>Good day!</h1>
      <p style={{ color:light.subtext,marginTop:8,animation:"fadeIn 0.4s ease 0.1s both" }}>How are you today?</p>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes slideUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
}

/* ─── Landing Screen ─── */
function LandingScreen({ onGetStarted }) {
  const [mode, setMode] = useState("welcome");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const submit = () => {
    if (mode === "signup") {
      if (!name.trim() || !email.trim() || !password.trim()) return setErr("Please fill all fields.");
      onGetStarted({ name: name.trim(), email: email.trim(), password, joinDate: new Date().toISOString(), profilePic: null });
    } else {
      if (!email.trim() || !password.trim()) return setErr("Please fill all fields.");
      onGetStarted({ name: email.split("@")[0], email: email.trim(), password, joinDate: new Date().toISOString(), profilePic: null });
    }
  };

  const inp = { width:"100%",padding:"14px 16px",borderRadius:12,border:"1.5px solid #E5E7EB",fontSize:15,outline:"none",fontFamily:"inherit",color:light.text,marginBottom:10,boxSizing:"border-box",backgroundColor:"#fff" };

  if (mode === "welcome") return (
    <div style={{ minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:24,backgroundColor:light.bg }}>
      <div style={{ width:"100%",maxWidth:360,textAlign:"center" }}>
        <div style={{ marginBottom:32 }}>
          <h1 style={{ fontSize:36,fontWeight:700,color:light.text,letterSpacing:"-0.5px" }}>My COMPanion</h1>
          <p style={{ color:light.subtext,marginTop:8 }}>Your personalized AI wellness &amp; productivity coach</p>
        </div>
        <button onClick={() => setMode("signup")} style={{ width:"100%",background:light.blue,color:"#fff",padding:"16px",borderRadius:16,fontWeight:700,fontSize:16,border:"none",marginBottom:12,cursor:"pointer" }}>
          Get Started
        </button>
        <button onClick={() => setMode("login")} style={{ width:"100%",background:"transparent",color:light.blue,padding:"14px",borderRadius:16,fontWeight:600,fontSize:15,border:`1.5px solid ${light.blue}`,cursor:"pointer" }}>
          I already have an account
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:24,backgroundColor:light.bg }}>
      <div style={{ width:"100%",maxWidth:360 }}>
        <button onClick={() => { setMode("welcome"); setErr(""); }} style={{ background:"none",border:"none",color:light.blue,fontSize:15,cursor:"pointer",marginBottom:16 }}>← Back</button>
        <h2 style={{ fontSize:26,fontWeight:700,color:light.text,marginBottom:4 }}>{mode === "signup" ? "Create Account" : "Welcome Back"}</h2>
        <p style={{ color:light.subtext,marginBottom:24,fontSize:14 }}>{mode === "signup" ? "Start your wellness journey" : "Log in to continue"}</p>
        {mode === "signup" && <input style={inp} placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />}
        <input style={inp} placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
        <input style={inp} placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        {err && <p style={{ color:light.red,fontSize:13,marginBottom:8 }}>{err}</p>}
        <button onClick={submit} style={{ width:"100%",background:light.blue,color:"#fff",padding:"16px",borderRadius:16,fontWeight:700,fontSize:16,border:"none",cursor:"pointer",marginTop:4 }}>
          {mode === "signup" ? "Sign Up" : "Log In"}
        </button>
        <p style={{ textAlign:"center",color:light.subtext,fontSize:13,marginTop:16 }}>
          {mode === "signup" ? "Already have an account? " : "Don't have an account? "}
          <span onClick={() => { setMode(mode==="signup"?"login":"signup"); setErr(""); }} style={{ color:light.blue,cursor:"pointer",fontWeight:600 }}>
            {mode === "signup" ? "Log In" : "Sign Up"}
          </span>
        </p>
      </div>
    </div>
  );
}

/* ─── Navigation ─── */
function Navigation({ view, setView, dm }) {
  const C = dm ? dark : light;
  const glassStyle = dm
    ? { background:"rgba(28,28,30,0.95)", backdropFilter:"blur(12px)", WebkitBackdropFilter:"blur(12px)" }
    : { background:"rgba(255,255,255,0.85)", backdropFilter:"blur(12px)", WebkitBackdropFilter:"blur(12px)" };
  const items = [
    { id:"home",    label:"Home",     Icon:Home        },
    { id:"mood",    label:"Mood",     Icon:Smile       },
    { id:"calendar",label:"Calendar", Icon:Calendar    },
    { id:"habits",  label:"Habits",   Icon:CheckCircle2},
    { id:"reminders",label:"Alerts",  Icon:Bell        },
    { id:"profile", label:"Profile",  Icon:User        },
  ];
  return (
    <nav style={{ position:"fixed",bottom:0,width:"100%",maxWidth:448,...glassStyle,borderTop:`1px solid ${C.border}`,paddingBottom:24,paddingTop:12,paddingLeft:24,paddingRight:24,display:"flex",justifyContent:"space-between",zIndex:40,boxSizing:"border-box" }}>
      {items.map(({ id, label, Icon }) => (
        <button key={id} onClick={() => setView(id)} style={{ display:"flex",flexDirection:"column",alignItems:"center",background:"none",border:"none",cursor:"pointer",color:view===id?C.blue:C.subtext,transition:"color 0.15s" }}>
          <Icon size={24} />
          <span style={{ fontSize:10,marginTop:3,fontWeight:500 }}>{label}</span>
        </button>
      ))}
    </nav>
  );
}

/* ─── Ring SVG ─── */
function Ring({ percent, size=64, color=light.blue, strokeWidth=4, dm }) {
  const trackColor = dm ? "#38383A" : "#E5E7EB";
  const r = (size/2) - strokeWidth;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform:"rotate(-90deg)" }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={trackColor} strokeWidth={strokeWidth} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={strokeWidth}
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        style={{ transition:"stroke-dashoffset 0.35s" }} />
    </svg>
  );
}

/* ─── Dashboard ─── */
function Dashboard({ setView, habitStats, dm }) {
  const C = dm ? dark : light;
  const [quote, setQuote] = useState("Small steps lead to big changes.");
  const [loading, setLoading] = useState(false);
  const quotes = [
    "Every small step forward is progress. Keep going!",
    "You are stronger than you think.",
    "Progress, not perfection, is the goal.",
    "Your effort today shapes your tomorrow.",
    "Believe in yourself and all that you are.",
  ];
  const refresh = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    setLoading(false);
  };
  const card = (onClick, iconBg, iconColor, Icon, title, sub) => (
    <button onClick={onClick}
      style={{ background:C.card,padding:20,borderRadius:24,boxShadow:"0 1px 8px rgba(0,0,0,0.08)",cursor:"pointer",border:"none",textAlign:"left",transition:"transform 0.1s" }}
      onMouseDown={e => e.currentTarget.style.transform="scale(0.97)"}
      onMouseUp={e => e.currentTarget.style.transform="scale(1)"}>
      <div style={{ background:iconBg,color:iconColor,width:40,height:40,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:12 }}>
        <Icon size={20} />
      </div>
      <h3 style={{ fontWeight:600,color:C.text,margin:0,fontSize:15 }}>{title}</h3>
      <p style={{ fontSize:12,color:C.subtext,marginTop:4 }}>{sub}</p>
    </button>
  );
  return (
    <div style={{ paddingBottom:96 }}>
      <header style={{ paddingTop:16,marginBottom:24 }}>
        <h1 style={{ fontSize:30,fontWeight:700,color:C.text,margin:0 }}>Dashboard</h1>
        <p style={{ color:C.subtext,marginTop:4 }}>Your progress at a glance</p>
      </header>
      {/* Progress card */}
      <div style={{ background:C.card,borderRadius:24,padding:24,boxShadow:"0 1px 8px rgba(0,0,0,0.08)",display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16 }}>
        <div>
          <p style={{ fontSize:11,fontWeight:700,color:C.subtext,textTransform:"uppercase",letterSpacing:"0.08em",margin:0 }}>Today's Progress</p>
          <h2 style={{ fontSize:26,fontWeight:700,color:C.text,margin:"4px 0 0" }}>{habitStats.percent}% Done</h2>
          <p style={{ fontSize:14,color:C.subtext,margin:"4px 0 0" }}>{habitStats.completed}/{habitStats.total} habits completed</p>
        </div>
        <div style={{ position:"relative",width:64,height:64 }}>
          <Ring percent={habitStats.percent} color={C.blue} dm={dm} />
          <div style={{ position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,color:C.blue }}>{habitStats.percent}%</div>
        </div>
      </div>
      {/* Motivation card */}
      <div style={{ background:C.blue,borderRadius:24,padding:24,color:"#fff",marginBottom:16,position:"relative",overflow:"hidden" }}>
        <div style={{ position:"relative",zIndex:1 }}>
          <h2 style={{ fontSize:18,fontWeight:600,margin:0 }}>Morning Motivation</h2>
          <p style={{ color:"rgba(255,255,255,0.85)",marginTop:8,fontSize:14,fontStyle:"italic" }}>{loading ? "Thinking..." : quote}</p>
          <button onClick={refresh} style={{ marginTop:14,background:"rgba(255,255,255,0.2)",color:"#fff",border:"none",borderRadius:99,padding:"5px 12px",fontSize:12,cursor:"pointer",display:"flex",alignItems:"center",gap:4 }}>
            <Sparkles size={14} /> ✨ New Spark
          </button>
        </div>
        <div style={{ position:"absolute",top:"-20%",right:"-10%",width:128,height:128,background:"rgba(255,255,255,0.1)",borderRadius:"50%",filter:"blur(24px)" }} />
      </div>
      {/* Quick nav grid */}
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:14 }}>
        {card(() => setView("habits"),  `${C.green}1A`,  C.green,  Trophy,   "Habits",   `${habitStats.total - habitStats.completed} remaining`)}
        {card(() => setView("calendar"),`${C.orange}1A`, C.orange, Calendar, "Calendar", "View schedule")}
      </div>
    </div>
  );
}

/* ─── Mood Tracker ─── */
function MoodTracker({ dm }) {
  const C = dm ? dark : light;
  const [selected, setSelected] = useState(null);
  const [advice, setAdvice] = useState("");
  const [loading, setLoading] = useState(false);
  const moods = [{ e:"🤩",l:"Fantastic" },{ e:"😊",l:"Good" },{ e:"😐",l:"Okay" },{ e:"😔",l:"Sad" },{ e:"😫",l:"Stressed" }];
  const map = {
    Fantastic:"Keep riding this wave of positivity! Share your good energy with others today.",
    Good:"You're doing great! Keep up the momentum and celebrate small wins.",
    Okay:"It's normal to have neutral days. Take time for self-care and rest.",
    Sad:"It's okay to feel down sometimes. Reach out to someone you trust or do something that brings you joy.",
    Stressed:"Take a deep breath. Break tasks into smaller steps and prioritize what matters most.",
  };
  const pick = async (e, l) => {
    setSelected(e); setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setAdvice(map[l]); setLoading(false);
  };
  const isSad = selected === "😫" || selected === "😔";
  return (
    <div style={{ paddingBottom:96 }}>
      <header style={{ paddingTop:16,marginBottom:24 }}>
        <h1 style={{ fontSize:30,fontWeight:700,color:C.text,margin:0 }}>Mood Tracker</h1>
        <p style={{ color:C.subtext,marginTop:4 }}>Check-in with yourself</p>
      </header>
      <div style={{ background:C.card,borderRadius:24,padding:24,boxShadow:"0 1px 8px rgba(0,0,0,0.08)",display:"flex",justifyContent:"space-around",marginBottom:16 }}>
        {moods.map(m => (
          <button key={m.e} onClick={() => pick(m.e, m.l)} style={{ fontSize:30,background:"none",border:"none",cursor:"pointer",transition:"transform 0.15s, opacity 0.15s",transform:selected===m.e?"scale(1.3)":"scale(1)",opacity:selected&&selected!==m.e?0.4:1 }}>{m.e}</button>
        ))}
      </div>
      {selected && (
        <div style={{ background:C.card,borderRadius:24,padding:24,boxShadow:"0 1px 8px rgba(0,0,0,0.08)",borderLeft:`4px solid ${isSad?C.red:C.blue}`,marginBottom:12 }}>
          <h3 style={{ fontWeight:600,color:C.text,marginBottom:12,display:"flex",alignItems:"center",gap:8 }}>
            {isSad ? <><Brain size={18}/> 🆘 Quick Support</> : <><Sparkles size={18}/> ✨ AI Coach</>}
          </h3>
          {loading
            ? <div style={{ display:"flex",alignItems:"center",gap:8,color:C.subtext,fontSize:14 }}><Loader2 size={16} style={{ animation:"spin 0.8s linear infinite" }}/> Thinking...</div>
            : <p style={{ fontSize:14,color:C.text,lineHeight:1.6,margin:0 }}>{advice}</p>
          }
        </div>
      )}
      {isSad && !loading && (
        <div style={{ background:`${C.orange}1A`,padding:16,borderRadius:16,display:"flex",gap:12,alignItems:"flex-start" }}>
          <span style={{ fontSize:18 }}>💡</span>
          <p style={{ fontSize:12,color:C.text,fontStyle:"italic",lineHeight:1.5,margin:0,opacity:0.8 }}>Reminder: It's okay to take a break. Your wellbeing matters more than your workload.</p>
        </div>
      )}
    </div>
  );
}

/* ─── Habit Tracker ─── */
function HabitTracker({ habits, setHabits, habitStats, dm }) {
  const C = dm ? dark : light;
  const [newH, setNewH] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [loading, setLoading] = useState(false);
  const strategies = [
    "Start small: Focus on one habit at a time. Master it before adding another.",
    "Track your progress: Use a simple checklist to visualize your consistency.",
    "Find your why: Connect each habit to a deeper purpose or goal.",
    "Stack habits: Attach new habits to existing routines for easier adoption.",
    "Celebrate wins: Acknowledge small victories to build momentum.",
  ];
  const add = () => { if (!newH.trim()) return; setHabits([...habits,{id:Date.now(),name:newH.trim(),done:false}]); setNewH(""); };
  const toggle = id => setHabits(habits.map(h => h.id===id ? {...h,done:!h.done} : h));
  const del = id => setHabits(habits.filter(h => h.id!==id));
  const strategy = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setSuggestion(strategies[Math.floor(Math.random() * strategies.length)]);
    setLoading(false);
  };
  return (
    <div style={{ paddingBottom:128 }}>
      <header style={{ paddingTop:16,marginBottom:24 }}>
        <h1 style={{ fontSize:30,fontWeight:700,color:C.text,margin:0 }}>Habit Tracker</h1>
        <p style={{ color:C.subtext,marginTop:4 }}>Build your routine</p>
      </header>
      <div style={{ background:C.card,borderRadius:24,padding:24,boxShadow:"0 1px 8px rgba(0,0,0,0.08)",display:"flex",alignItems:"center",gap:24,marginBottom:16 }}>
        <div style={{ position:"relative",width:80,height:80,flexShrink:0 }}>
          <Ring percent={habitStats.percent} size={80} color={C.green} strokeWidth={5} dm={dm} />
          <div style={{ position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:C.green }}>{habitStats.percent}%</div>
        </div>
        <div>
          <h3 style={{ fontWeight:700,color:C.text,margin:0 }}>Daily Progress</h3>
          <p style={{ fontSize:14,color:C.subtext,marginTop:4,lineHeight:1.4 }}>You've completed {habitStats.completed} of {habitStats.total} habits today.</p>
        </div>
      </div>
      <div style={{ display:"flex",gap:8,marginBottom:16 }}>
        <input value={newH} onChange={e=>setNewH(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} placeholder="New habit..."
          style={{ flex:1,background:C.inputBg,border:`1px solid ${C.border}`,borderRadius:16,padding:"12px 16px",boxShadow:"0 1px 8px rgba(0,0,0,0.06)",fontSize:14,outline:"none",fontFamily:"inherit",color:C.text }} />
        <button onClick={add} style={{ background:C.green,color:"#fff",padding:12,borderRadius:16,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}><Plus size={20}/></button>
      </div>
      <div style={{ display:"flex",flexDirection:"column",gap:10,marginBottom:16 }}>
        {habits.map(h => (
          <div key={h.id} style={{ background:C.card,padding:16,borderRadius:20,boxShadow:"0 1px 8px rgba(0,0,0,0.08)",display:"flex",alignItems:"center",justifyContent:"space-between" }}>
            <div style={{ display:"flex",alignItems:"center",gap:16 }}>
              <button onClick={()=>toggle(h.id)} style={{ width:32,height:32,borderRadius:"50%",border:`2px solid ${h.done?C.green:C.border}`,background:h.done?C.green:"transparent",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",transition:"all 0.15s" }}>
                {h.done && <CheckCircle2 size={18} color="#fff"/>}
              </button>
              <span style={{ fontWeight:500,fontSize:14,color:h.done?C.subtext:C.text,textDecoration:h.done?"line-through":"none" }}>{h.name}</span>
            </div>
            <button onClick={()=>del(h.id)} style={{ background:"none",border:"none",cursor:"pointer",color:C.red,opacity:0.5 }}><Trash2 size={18}/></button>
          </div>
        ))}
      </div>
      <button onClick={strategy} style={{ width:"100%",background:C.card,border:`1.5px solid ${C.blue}`,color:C.blue,padding:"16px",borderRadius:16,fontWeight:700,fontSize:14,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:"0 1px 8px rgba(0,0,0,0.06)" }}>
        {loading ? <Loader2 size={18} style={{ animation:"spin 0.8s linear infinite" }}/> : <Sparkles size={18}/>} ✨ Weekly AI Strategy
      </button>
      {suggestion && (
        <div style={{ marginTop:14,background:`${C.blue}12`,border:`1px solid ${C.blue}33`,padding:20,borderRadius:24 }}>
          <p style={{ fontSize:14,color:C.text,lineHeight:1.6,margin:0 }}>{suggestion}</p>
        </div>
      )}
    </div>
  );
}

/* ─── Calendar ─── */
function CalendarPage({ tasks, setTasks, dm }) {
  const C = dm ? dark : light;
  const today = new Date().getDate();
  const [sel, setSel] = useState(today);
  const [newT, setNewT] = useState("");
  const [todayAlert, setTodayAlert] = useState(null);
  const alertTimer = useRef(null);

  const dayTasks = useMemo(() => tasks.filter(t => t.date === sel), [tasks, sel]);

  const add = () => {
    if (!newT.trim()) return;
    const taskText = newT.trim();
    setTasks([...tasks, { id:Date.now(), text:taskText, date:sel, done:false }]);
    // ── Deadline alert when task is added to TODAY ──
    if (sel === today) {
      if (alertTimer.current) clearTimeout(alertTimer.current);
      setTodayAlert(`"${taskText}" is due today!`);
      alertTimer.current = setTimeout(() => setTodayAlert(null), 5000);
    }
    setNewT("");
  };

  const toggle = id => setTasks(tasks.map(t => t.id===id ? {...t,done:!t.done} : t));
  const del = id => setTasks(tasks.filter(t => t.id!==id));
  const dayLabels = ["S","M","T","W","T","F","S"];

  // Clean up timer on unmount
  useEffect(() => () => { if (alertTimer.current) clearTimeout(alertTimer.current); }, []);

  return (
    <div style={{ paddingBottom:128 }}>
      <header style={{ paddingTop:16,marginBottom:24 }}>
        <h1 style={{ fontSize:30,fontWeight:700,color:C.text,margin:0 }}>Calendar</h1>
        <p style={{ color:C.subtext,marginTop:4 }}>Manage your schedule</p>
      </header>

      {/* ── Today Deadline Alert Banner ── */}
      {todayAlert && (
        <div style={{ background:C.orange,borderRadius:18,padding:"14px 18px",marginBottom:16,display:"flex",alignItems:"center",gap:12,boxShadow:"0 3px 14px rgba(0,0,0,0.18)",animation:"slideUp 0.3s ease" }}>
          <span style={{ fontSize:22,flexShrink:0 }}>⏰</span>
          <div style={{ flex:1 }}>
            <p style={{ color:"#fff",fontWeight:700,fontSize:14,margin:0 }}>Deadline Today!</p>
            <p style={{ color:"rgba(255,255,255,0.88)",fontSize:13,margin:"2px 0 0" }}>{todayAlert}</p>
          </div>
          <button onClick={() => setTodayAlert(null)} style={{ background:"rgba(255,255,255,0.25)",border:"none",color:"#fff",cursor:"pointer",fontSize:16,lineHeight:1,padding:"4px 8px",borderRadius:8,flexShrink:0 }}>✕</button>
        </div>
      )}

      {/* Calendar grid */}
      <div style={{ background:C.card,borderRadius:24,padding:24,boxShadow:"0 1px 8px rgba(0,0,0,0.08)",marginBottom:16 }}>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4,textAlign:"center",marginBottom:12 }}>
          {dayLabels.map((d,i) => <span key={i} style={{ fontSize:11,fontWeight:700,color:C.subtext }}>{d}</span>)}
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4,textAlign:"center" }}>
          {Array.from({length:30}, (_,i) => i+1).map(day => {
            const hasTasks = tasks.some(t => t.date===day);
            const isSelected = sel===day;
            const isToday = day===today;
            return (
              <button key={day} onClick={() => setSel(day)} style={{
                padding:"8px 0",
                borderRadius:"50%",
                border: isToday && !isSelected ? `2px solid ${C.blue}` : "2px solid transparent",
                cursor:"pointer",
                fontSize:14,
                position:"relative",
                background: isSelected ? C.blue : "transparent",
                color: isSelected ? "#fff" : isToday ? C.blue : C.text,
                fontWeight: isSelected || isToday ? 700 : 400,
                transition:"all 0.15s",
              }}>
                {day}
                {hasTasks && (
                  <span style={{ position:"absolute",bottom:2,left:"50%",transform:"translateX(-50%)",width:4,height:4,borderRadius:"50%",background:isSelected?"#fff":C.blue,display:"block" }}/>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Task input */}
      <div style={{ display:"flex",gap:8,marginBottom:14 }}>
        <input value={newT} onChange={e=>setNewT(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} placeholder="New task..."
          style={{ flex:1,background:C.inputBg,border:`1px solid ${C.border}`,borderRadius:16,padding:"12px 16px",boxShadow:"0 1px 8px rgba(0,0,0,0.06)",fontSize:14,outline:"none",fontFamily:"inherit",color:C.text }} />
        <button onClick={add} style={{ background:C.blue,color:"#fff",padding:12,borderRadius:16,border:"none",cursor:"pointer" }}><Plus size={20}/></button>
      </div>

      {/* Task list */}
      <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
        {dayTasks.map(t => (
          <div key={t.id} style={{ background:C.card,padding:16,borderRadius:20,boxShadow:"0 1px 8px rgba(0,0,0,0.08)",display:"flex",alignItems:"center",justifyContent:"space-between" }}>
            <div style={{ display:"flex",alignItems:"center",gap:12 }}>
              <button onClick={()=>toggle(t.id)} style={{ width:20,height:20,borderRadius:"50%",border:`2px solid ${t.done?C.green:C.border}`,background:t.done?C.green:"transparent",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0 }}>
                {t.done && <CheckCircle2 size={14} color="#fff"/>}
              </button>
              <span style={{ fontSize:14,color:t.done?C.subtext:C.text,textDecoration:t.done?"line-through":"none" }}>{t.text}</span>
            </div>
            <button onClick={()=>del(t.id)} style={{ background:"none",border:"none",cursor:"pointer",color:C.red,opacity:0.5,flexShrink:0 }}><Trash2 size={16}/></button>
          </div>
        ))}
        {dayTasks.length===0 && (
          <p style={{ textAlign:"center",color:C.subtext,fontSize:14,padding:"32px 0" }}>No tasks for this day</p>
        )}
      </div>
    </div>
  );
}

/* ─── Alerts ─── */
function Alerts({ tasks, dm }) {
  const C = dm ? dark : light;
  const today = new Date().getDate();
  const todayTasks = useMemo(() => tasks.filter(t => t.date === today), [tasks, today]);

  return (
    <div style={{ paddingBottom:96 }}>
      <header style={{ paddingTop:16,marginBottom:24 }}>
        <h1 style={{ fontSize:30,fontWeight:700,color:C.text,margin:0 }}>Alerts</h1>
        <p style={{ color:C.subtext,marginTop:4 }}>Don't miss a beat</p>
      </header>

      {todayTasks.length > 0 ? (
        <>
          {/* Header banner */}
          <div style={{ background:`${C.orange}18`,border:`1.5px solid ${C.orange}55`,borderRadius:16,padding:"12px 16px",display:"flex",alignItems:"center",gap:10,marginBottom:12 }}>
            <span style={{ fontSize:18 }}>⏰</span>
            <div>
              <p style={{ fontWeight:700,fontSize:14,color:C.orange,margin:0 }}>Today's Deadlines</p>
              <p style={{ fontSize:12,color:C.subtext,margin:"2px 0 0" }}>{todayTasks.filter(t=>!t.done).length} task{todayTasks.filter(t=>!t.done).length!==1?"s":""} still pending</p>
            </div>
          </div>
          {/* Task cards */}
          <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
            {todayTasks.map(t => (
              <div key={t.id} style={{ background:C.card,borderRadius:20,padding:"14px 16px",boxShadow:"0 1px 8px rgba(0,0,0,0.08)",display:"flex",alignItems:"center",gap:14,borderLeft:`4px solid ${t.done?C.green:C.orange}` }}>
                <div style={{ width:38,height:38,borderRadius:"50%",background:t.done?`${C.green}18`:`${C.orange}18`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                  <span style={{ fontSize:18 }}>{t.done ? "✅" : "⏰"}</span>
                </div>
                <div style={{ flex:1 }}>
                  <p style={{ fontWeight:600,fontSize:14,color:C.text,margin:0,textDecoration:t.done?"line-through":"none" }}>{t.text}</p>
                  <p style={{ fontSize:12,color:t.done?C.green:C.orange,margin:"3px 0 0",fontWeight:500 }}>{t.done ? "Completed" : "Due today"}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div style={{ background:C.card,borderRadius:24,padding:32,boxShadow:"0 1px 8px rgba(0,0,0,0.08)",textAlign:"center" }}>
          <span style={{ fontSize:40 }}>🎉</span>
          <p style={{ fontWeight:600,color:C.text,fontSize:16,margin:"12px 0 4px" }}>All clear!</p>
          <p style={{ fontSize:14,color:C.subtext,margin:0 }}>No deadlines for today. Enjoy your day!</p>
        </div>
      )}
    </div>
  );
}

/* ─── Profile ─── */
function Profile({ user, setUser, onLogout, dm, toggleDark }) {
  const C = dm ? dark : light;
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const fileInputRef = useRef(null);

  const save = () => { setUser({...user, name:editName}); setEditing(false); };

  const handlePicChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setUser({...user, profilePic: ev.target.result});
    reader.readAsDataURL(file);
    // Reset input so same file can be re-selected
    e.target.value = "";
  };

  const statCard = (val, label, color) => (
    <div style={{ background:C.bg,borderRadius:16,padding:16,textAlign:"center" }}>
      <p style={{ fontSize:22,fontWeight:700,color,margin:0 }}>{val}</p>
      <p style={{ fontSize:11,color:C.subtext,marginTop:4 }}>{label}</p>
    </div>
  );

  return (
    <div style={{ paddingBottom:96 }}>
      <header style={{ paddingTop:16,marginBottom:24 }}>
        <h1 style={{ fontSize:30,fontWeight:700,color:C.text,margin:0 }}>Profile</h1>
        <p style={{ color:C.subtext,marginTop:4 }}>Your account settings</p>
      </header>

      {/* Profile header card */}
      <div style={{ background:`linear-gradient(135deg, ${C.blue}, #0055cc)`,borderRadius:24,padding:32,color:"#fff",marginBottom:16 }}>
        <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24 }}>

          {/* ── Customizable Profile Picture ── */}
          <div style={{ position:"relative" }}>
            <div style={{ width:76,height:76,borderRadius:"50%",overflow:"hidden",background:"rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",border:"2.5px solid rgba(255,255,255,0.5)" }}>
              {user.profilePic
                ? <img src={user.profilePic} alt="Profile" style={{ width:"100%",height:"100%",objectFit:"cover" }} />
                : <span style={{ fontSize:30,fontWeight:700 }}>{user.name.charAt(0).toUpperCase()}</span>
              }
            </div>
            {/* Camera button overlay */}
            <button
              onClick={() => fileInputRef.current?.click()}
              style={{ position:"absolute",bottom:0,right:0,width:28,height:28,borderRadius:"50%",background:"#fff",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 1px 6px rgba(0,0,0,0.25)" }}
              title="Change profile picture"
            >
              <Camera size={14} color={C.blue} />
            </button>
            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display:"none" }}
              onChange={handlePicChange}
            />
          </div>

          <button onClick={() => setEditing(!editing)} style={{ background:"rgba(255,255,255,0.2)",border:"none",borderRadius:"50%",padding:8,cursor:"pointer",color:"#fff",display:"flex" }}>
            <Edit2 size={18}/>
          </button>
        </div>

        {editing ? (
          <div>
            <input value={editName} onChange={e=>setEditName(e.target.value)}
              style={{ width:"100%",padding:"10px 14px",borderRadius:10,background:"rgba(255,255,255,0.2)",border:"1px solid rgba(255,255,255,0.4)",color:"#fff",fontSize:15,marginBottom:10,outline:"none",boxSizing:"border-box",fontFamily:"inherit" }} />
            <div style={{ display:"flex",gap:8 }}>
              <button onClick={save} style={{ flex:1,background:"#fff",color:C.blue,border:"none",borderRadius:10,padding:"10px",fontWeight:600,cursor:"pointer" }}>Save</button>
              <button onClick={() => { setEditName(user.name); setEditing(false); }} style={{ flex:1,background:"rgba(255,255,255,0.2)",color:"#fff",border:"none",borderRadius:10,padding:"10px",fontWeight:600,cursor:"pointer" }}>Cancel</button>
            </div>
          </div>
        ) : (
          <div>
            <h2 style={{ fontSize:24,fontWeight:700,margin:0 }}>{user.name}</h2>
            <p style={{ color:"rgba(255,255,255,0.8)",marginTop:4 }}>Wellness Enthusiast</p>
          </div>
        )}
      </div>

      {/* Account info */}
      <div style={{ background:C.card,borderRadius:24,padding:24,boxShadow:"0 1px 8px rgba(0,0,0,0.08)",marginBottom:16 }}>
        <div style={{ display:"flex",alignItems:"center",gap:12,marginBottom:16 }}>
          <Mail size={20} color={C.blue}/>
          <div>
            <p style={{ fontSize:11,color:C.subtext,fontWeight:600,margin:0 }}>Email</p>
            <p style={{ color:C.text,fontWeight:500,margin:"2px 0 0" }}>{user.email}</p>
          </div>
        </div>
        <div style={{ borderTop:`1px solid ${C.divider}`,paddingTop:16,display:"flex",alignItems:"center",gap:12 }}>
          <Calendar size={20} color={C.green}/>
          <div>
            <p style={{ fontSize:11,color:C.subtext,fontWeight:600,margin:0 }}>Member Since</p>
            <p style={{ color:C.text,fontWeight:500,margin:"2px 0 0" }}>{new Date(user.joinDate).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ background:C.card,borderRadius:24,padding:24,boxShadow:"0 1px 8px rgba(0,0,0,0.08)",marginBottom:16 }}>
        <h3 style={{ fontWeight:700,color:C.text,marginBottom:16,fontSize:17 }}>Your Stats</h3>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
          {statCard("7",   "Day Streak",       C.blue)}
          {statCard("42",  "Total Habits",     C.green)}
          {statCard("89%", "Completion Rate",  C.orange)}
          {statCard("15",  "Days Active",      C.purple)}
        </div>
      </div>

      {/* Preferences — Dark Mode toggle is wired */}
      <div style={{ background:C.card,borderRadius:24,padding:24,boxShadow:"0 1px 8px rgba(0,0,0,0.08)",marginBottom:16 }}>
        <h3 style={{ fontWeight:700,color:C.text,marginBottom:16,fontSize:17 }}>Preferences</h3>
        {[
          { label:"Notifications",    isChecked:true,     onChange:null         },
          { label:"Dark Mode",        isChecked:dm,       onChange:toggleDark   },
          { label:"Daily Reminders",  isChecked:true,     onChange:null         },
        ].map(({ label, isChecked, onChange }, i, arr) => (
          <div key={label} style={{ display:"flex",alignItems:"center",justifyContent:"space-between",paddingTop:i>0?14:0,paddingBottom:i<arr.length-1?14:0,borderBottom:i<arr.length-1?`1px solid ${C.divider}`:"none" }}>
            <span style={{ color:C.text,fontSize:15 }}>{label}</span>
            <input
              type="checkbox"
              checked={isChecked}
              onChange={onChange || (() => {})}
              style={{ width:20,height:20,accentColor:C.blue,cursor:"pointer" }}
            />
          </div>
        ))}
      </div>

      <button onClick={onLogout} style={{ width:"100%",background:C.red,color:"#fff",borderRadius:16,padding:"16px",fontWeight:600,fontSize:15,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8 }}>
        <LogOut size={20}/> Logout
      </button>
    </div>
  );
}

/* ─── App Root ─── */
export default function App() {
  const [loading, setLoading]   = useState(true);
  const [authed, setAuthed]     = useState(false);
  const [user, setUser]         = useState(null);
  const [view, setView]         = useState("home");
  const [tasks, setTasks]       = useState([{ id:1, text:"Group meeting", date:new Date().getDate(), done:false }]);
  const [habits, setHabits]     = useState([{ id:1,name:"Drink 8 Glasses of Water",done:false },{ id:2,name:"Morning Stretch",done:true }]);
  const [darkMode, setDarkMode] = useState(false);

  const toggleDark = () => setDarkMode(d => !d);
  const C = darkMode ? dark : light;

  const habitStats = useMemo(() => {
    const total = habits.length, completed = habits.filter(h => h.done).length;
    return { total, completed, percent: total===0 ? 0 : Math.round((completed/total)*100) };
  }, [habits]);

  if (loading) return <LoadingScreen onComplete={() => setLoading(false)} />;
  if (!authed) return <LandingScreen onGetStarted={u => { setUser(u); setAuthed(true); }} />;

  return (
    <div style={{ minHeight:"100vh",backgroundColor:C.bg,fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif",display:"flex",justifyContent:"center",WebkitTapHighlightColor:"transparent",transition:"background-color 0.3s" }}>
      <style>{`*{box-sizing:border-box}@keyframes spin{to{transform:rotate(360deg)}}@keyframes slideUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <main style={{ width:"100%",maxWidth:448,padding:"0 24px",height:"100vh",overflowY:"auto",overflowX:"hidden" }}>
        {view==="home"      && <Dashboard    setView={setView} habitStats={habitStats} dm={darkMode}/>}
        {view==="mood"      && <MoodTracker  dm={darkMode}/>}
        {view==="calendar"  && <CalendarPage tasks={tasks} setTasks={setTasks} dm={darkMode}/>}
        {view==="habits"    && <HabitTracker habits={habits} setHabits={setHabits} habitStats={habitStats} dm={darkMode}/>}
        {view==="reminders" && <Alerts       tasks={tasks} dm={darkMode}/>}
        {view==="profile"   && <Profile      user={user} setUser={setUser} dm={darkMode} toggleDark={toggleDark} onLogout={() => { setAuthed(false); setUser(null); setView("home"); }}/>}
      </main>
      <Navigation view={view} setView={setView} dm={darkMode}/>
    </div>
  );
}
