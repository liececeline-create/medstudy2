import { useState, useEffect, useRef } from "react";

const C = {
  bg: "#0a0f1e", surf: "#111827", surf2: "#161e30", border: "#1e2d45",
  accent: "#00d4ff", green: "#00e5a0", orange: "#ff9500", red: "#ff4d6d",
  purple: "#a78bfa", text: "#e2eaf4", muted: "#6b7f99", dim: "#374151",
};

const TYPE_COLORS = {
  KP:"#00d4ff", ARDA:"#a78bfa", SGD:"#00e5a0", Praktikum:"#ff9500",
  "Skill Lab":"#ff4d6d", Tutorial:"#fbbf24", Koas:"#34d399",
  Organisasi:"#f472b6", Personal:"#94a3b8",
};
const TYPES = Object.keys(TYPE_COLORS);
const DAYS = ["","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
const CATS = ["Laporan","Presentasi","Mini CEX","Refleksi","Tugas Individu","Skill Assessment","Lainnya"];
const today = new Date();
const DAY_NAMES = ["Min","Sen","Sel","Rab","Kam","Jum","Sab"];
const MONTHS = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];

function useLS(key, def) {
  const [v, setV] = useState(() => { try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : def; } catch { return def; } });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }, [key, v]);
  return [v, setV];
}

function daysUntil(d) { return Math.ceil((new Date(d) - today) / 86400000); }

function Btn({ children, onClick, color = C.accent, style = {}, disabled }) {
  return <button onClick={onClick} disabled={disabled} style={{ padding: "10px 18px", borderRadius: 12, border: "none", cursor: disabled ? "not-allowed" : "pointer", background: color + "22", color, fontSize: 13, fontWeight: 600, opacity: disabled ? 0.5 : 1, ...style }}>{children}</button>;
}

function BtnSolid({ children, onClick, color = C.accent, style = {} }) {
  return <button onClick={onClick} style={{ padding: "11px 20px", borderRadius: 12, border: "none", cursor: "pointer", background: color, color: color === C.accent ? C.bg : "#fff", fontSize: 13, fontWeight: 700, ...style }}>{children}</button>;
}

function Card({ children, style = {} }) {
  return <div style={{ background: C.surf, borderRadius: 16, border: `1px solid ${C.border}`, padding: 18, ...style }}>{children}</div>;
}

function SecTitle({ children, color = C.muted }) {
  return <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color, marginBottom: 14 }}>{children}</div>;
}

function Bar({ val, max = 100, color }) {
  return <div style={{ height: 6, borderRadius: 6, background: C.border, overflow: "hidden" }}>
    <div style={{ width: `${Math.min(100, (val/max)*100)}%`, height: "100%", background: color, borderRadius: 6, transition: "width 0.8s ease" }} />
  </div>;
}

function Badge({ label, color }) {
  return <span style={{ fontSize: 10, padding: "3px 8px", borderRadius: 8, background: color + "22", color, fontWeight: 700 }}>{label}</span>;
}

function Modal({ title, onClose, children }) {
  return <div style={{ position: "fixed", inset: 0, background: "#000b", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={e => e.target === e.currentTarget && onClose()}>
    <div style={{ background: C.surf, borderRadius: 20, border: `1px solid ${C.border}`, padding: 24, width: "100%", maxWidth: 420, maxHeight: "88vh", overflowY: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div style={{ fontSize: 16, fontWeight: 700 }}>{title}</div>
        <button onClick={onClose} style={{ background: C.border, border: "none", borderRadius: 8, color: C.text, width: 32, height: 32, cursor: "pointer", fontSize: 18, lineHeight: 1 }}>×</button>
      </div>
      {children}
    </div>
  </div>;
}

function Field({ label, value, onChange, type = "text", opts, min, max }) {
  const s = { width: "100%", background: C.surf2, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 12px", color: C.text, fontSize: 14, outline: "none", marginBottom: 12, fontFamily: "inherit" };
  return <div>
    {label && <div style={{ fontSize: 12, color: C.muted, marginBottom: 5 }}>{label}</div>}
    {opts ? <select value={value} onChange={e => onChange(e.target.value)} style={s}>{opts.map(o => <option key={o} value={o}>{o}</option>)}</select>
      : <input type={type} value={value} onChange={e => onChange(e.target.value)} style={s} min={min} max={max} />}
  </div>;
}

// ===== POMODORO =====
function Pomodoro() {
  const [sec, setSec] = useState(25*60);
  const [run, setRun] = useState(false);
  const [mode, setMode] = useState("focus");
  const [count, setCount] = useState(0);
  const ref = useRef();
  useEffect(() => {
    if (run) ref.current = setInterval(() => setSec(s => { if (s <= 1) { setRun(false); setCount(c => c+1); return 0; } return s-1; }), 1000);
    else clearInterval(ref.current);
    return () => clearInterval(ref.current);
  }, [run]);
  const total = mode === "focus" ? 25*60 : 5*60;
  const pct = ((total-sec)/total)*100;
  const r = 52, circ = 2*Math.PI*r;
  const mm = String(Math.floor(sec/60)).padStart(2,"0");
  const ss = String(sec%60).padStart(2,"0");
  return <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:16 }}>
    <div style={{ display:"flex", gap:8 }}>
      {["focus","break"].map(m => <button key={m} onClick={() => { setMode(m); setRun(false); setSec(m==="focus"?25*60:5*60); }} style={{ padding:"6px 16px", borderRadius:20, border:"none", cursor:"pointer", background: mode===m ? C.accent : C.border, color: mode===m ? C.bg : C.muted, fontSize:12, fontWeight:600 }}>{m==="focus"?"🎯 Focus":"☕ Break"}</button>)}
    </div>
    <svg width={130} height={130} style={{ transform:"rotate(-90deg)" }}>
      <circle cx={65} cy={65} r={r} fill="none" stroke={C.border} strokeWidth={7} />
      <circle cx={65} cy={65} r={r} fill="none" stroke={mode==="focus"?C.accent:C.green} strokeWidth={7} strokeDasharray={circ} strokeDashoffset={circ*(1-pct/100)} strokeLinecap="round" style={{ transition:"stroke-dashoffset 1s linear" }} />
      <text x={65} y={65} textAnchor="middle" dominantBaseline="central" style={{ fill:C.text, fontSize:26, fontWeight:700, fontFamily:"monospace", transform:"rotate(90deg)", transformOrigin:"65px 65px" }}>{mm}:{ss}</text>
    </svg>
    <div style={{ fontSize:12, color:C.muted }}>🍅 {count} sesi selesai hari ini</div>
    <div style={{ display:"flex", gap:10 }}>
      <BtnSolid onClick={() => setRun(r => !r)} color={run?C.orange:C.accent}>{run?"⏸ Pause":"▶ Mulai"}</BtnSolid>
      <button onClick={() => { setRun(false); setSec(mode==="focus"?25*60:5*60); }} style={{ padding:"10px 14px", borderRadius:12, border:`1px solid ${C.border}`, background:"transparent", color:C.muted, cursor:"pointer", fontSize:14 }}>↺</button>
    </div>
  </div>;
}

// ===== MAIN APP =====
export default function App() {
  const [tab, setTab] = useState("dashboard");

  const [schedule, setSchedule] = useLS("ms_schedule", [
    { id:1, day:1, time:"08:00", end:"10:00", title:"KP Nefrologi", type:"KP", room:"Aula A" },
    { id:2, day:2, time:"08:00", end:"11:00", title:"Praktikum Fisiologi", type:"Praktikum", room:"Lab Fisiologi" },
    { id:3, day:3, time:"14:00", end:"17:00", title:"Skill Lab OSCE", type:"Skill Lab", room:"Lab Skills" },
  ]);
  const [tasks, setTasks] = useLS("ms_tasks", [
    { id:1, title:"Laporan Praktikum Fisiologi", deadline:"2026-06-10", priority:"high", category:"Laporan", done:false, estimatedHours:3 },
    { id:2, title:"Mini CEX Anamnesis", deadline:"2026-06-15", priority:"medium", category:"Mini CEX", done:false, estimatedHours:1 },
  ]);
  const [exams, setExams] = useLS("ms_exams", [
    { id:1, name:"CBT Blok Nefrologi", date:"2026-06-20", topics:["AKI","CKD","GN"], readiness:45 },
    { id:2, name:"OSCE Skill Lab", date:"2026-06-28", topics:["Anamnesis","Pemfis"], readiness:60 },
  ]);
  const [grades, setGrades] = useLS("ms_grades", [
    { id:1, subject:"Fisiologi", score:78, maxScore:100, date:"2026-05-10" },
    { id:2, subject:"Anatomi", score:85, maxScore:100, date:"2026-05-15" },
  ]);
  const [mood, setMood] = useLS("ms_mood_today", 3);
  const [energy, setEnergy] = useLS("ms_energy_today", 3);
  const [studyHours, setStudyHours] = useLS("ms_study_hours", []);
  const [taskFilter, setTaskFilter] = useState("all");

  // Modal states
  const [modal, setModal] = useState(null); // "sched"|"task"|"exam"|"grade"|"studyhours"
  const [editing, setEditing] = useState(null);

  // Forms
  const [sf, setSf] = useState({ day:1, time:"08:00", end:"09:00", title:"", type:"KP", room:"" });
  const [tf, setTf] = useState({ title:"", deadline:"", priority:"medium", category:"Laporan", estimatedHours:1, done:false });
  const [ef, setEf] = useState({ name:"", date:"", topics:"", readiness:0 });
  const [gf, setGf] = useState({ subject:"", score:"", maxScore:100, date:new Date().toISOString().split("T")[0] });
  const [shf, setShf] = useState({ hours:"", date:new Date().toISOString().split("T")[0] });

  function openModal(type, item = null) {
    setEditing(item);
    if (type === "sched") setSf(item ? { day:item.day, time:item.time, end:item.end, title:item.title, type:item.type, room:item.room } : { day:1, time:"08:00", end:"09:00", title:"", type:"KP", room:"" });
    if (type === "task") setTf(item ? { title:item.title, deadline:item.deadline, priority:item.priority, category:item.category, estimatedHours:item.estimatedHours, done:item.done } : { title:"", deadline:"", priority:"medium", category:"Laporan", estimatedHours:1, done:false });
    if (type === "exam") setEf(item ? { name:item.name, date:item.date, topics:Array.isArray(item.topics)?item.topics.join(", "):item.topics, readiness:item.readiness } : { name:"", date:"", topics:"", readiness:0 });
    if (type === "grade") setGf(item ? { subject:item.subject, score:item.score, maxScore:item.maxScore, date:item.date } : { subject:"", score:"", maxScore:100, date:new Date().toISOString().split("T")[0] });
    if (type === "studyhours") setShf({ hours:"", date:new Date().toISOString().split("T")[0] });
    setModal(type);
  }

  function saveSched() {
    if (!sf.title) return;
    if (editing) setSchedule(p => p.map(x => x.id===editing.id ? {...sf, id:editing.id} : x));
    else setSchedule(p => [...p, {...sf, id:Date.now()}]);
    setModal(null);
  }
  function saveTask() {
    if (!tf.title) return;
    if (editing) setTasks(p => p.map(x => x.id===editing.id ? {...tf, id:editing.id} : x));
    else setTasks(p => [...p, {...tf, id:Date.now()}]);
    setModal(null);
  }
  function saveExam() {
    if (!ef.name) return;
    const topics = typeof ef.topics==="string" ? ef.topics.split(",").map(t=>t.trim()).filter(Boolean) : ef.topics;
    if (editing) setExams(p => p.map(x => x.id===editing.id ? {...ef, topics, id:editing.id} : x));
    else setExams(p => [...p, {...ef, topics, id:Date.now()}]);
    setModal(null);
  }
  function saveGrade() {
    if (!gf.subject || gf.score==="") return;
    if (editing) setGrades(p => p.map(x => x.id===editing.id ? {...gf, id:editing.id} : x));
    else setGrades(p => [...p, {...gf, id:Date.now()}]);
    setModal(null);
  }
  function saveStudyHours() {
    if (!shf.hours) return;
    setStudyHours(p => [...p, { id:Date.now(), hours:Number(shf.hours), date:shf.date }]);
    setModal(null);
  }

  // Derived
  const todaySched = schedule.filter(s => s.day === today.getDay()).sort((a,b) => a.time.localeCompare(b.time));
  const nearestExam = [...exams].sort((a,b) => new Date(a.date)-new Date(b.date))[0];
  const pendingTasks = tasks.filter(t => !t.done);
  const filteredTasks = taskFilter==="all" ? tasks : tasks.filter(t => t.priority===taskFilter);
  const weekHours = studyHours.filter(h => { const d=new Date(h.date); const diff=(today-d)/86400000; return diff>=0&&diff<7; }).reduce((s,h)=>s+h.hours,0);

  // Burnout: if >5 schedule items this week OR mood<=2 OR energy<=2
  const weekSched = schedule.filter(s => s.day >= 1 && s.day <= 5).length;
  const burnoutLevel = (weekSched >= 6 ? 2 : weekSched >= 4 ? 1 : 0) + (mood <= 2 ? 2 : 0) + (energy <= 2 ? 1 : 0);
  const burnoutRisk = burnoutLevel >= 4 ? "Tinggi 🔴" : burnoutLevel >= 2 ? "Sedang 🟡" : "Rendah 🟢";
  const burnoutColor = burnoutLevel >= 4 ? C.red : burnoutLevel >= 2 ? C.orange : C.green;

  const avgGrade = grades.length ? (grades.reduce((s,g) => s+(g.score/g.maxScore*100),0)/grades.length).toFixed(1) : 0;

  const tabs = [
    {id:"dashboard",icon:"⊞",label:"Dashboard"},
    {id:"schedule",icon:"📅",label:"Jadwal"},
    {id:"tasks",icon:"✓",label:"Tugas"},
    {id:"exams",icon:"📝",label:"Ujian"},
    {id:"grades",icon:"📊",label:"Nilai"},
    {id:"focus",icon:"◉",label:"Focus"},
    {id:"wellness",icon:"♡",label:"Wellness"},
  ];

  const priorityColor = p => p==="high"?C.red:p==="medium"?C.orange:C.muted;

  return (
    <div style={{ minHeight:"100vh", background:C.bg, color:C.text, fontFamily:"'DM Sans',-apple-system,sans-serif", display:"flex", flexDirection:"column" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@700&display=swap');
        *{box-sizing:border-box;} ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-thumb{background:#1e2d45;border-radius:4px}
        textarea,input,select{font-family:inherit;} button{transition:opacity 0.15s,transform 0.1s} button:active{transform:scale(0.97)}
        @keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        .page{animation:fadeUp 0.25s ease}
      `}</style>

      {/* HEADER */}
      <div style={{ background:C.surf, borderBottom:`1px solid ${C.border}`, padding:"0 16px", height:54, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:30, height:30, borderRadius:9, background:`linear-gradient(135deg,${C.accent},${C.purple})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>⚕</div>
          <div>
            <div style={{ fontSize:14, fontWeight:700 }}>MedStudy</div>
            <div style={{ fontSize:10, color:C.muted }}>Academic Manager</div>
          </div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontSize:12, color:C.muted }}>{DAY_NAMES[today.getDay()]}, {today.getDate()} {MONTHS[today.getMonth()]}</div>
          <div style={{ fontSize:10, color:burnoutColor, fontWeight:600 }}>Burnout: {burnoutRisk}</div>
        </div>
      </div>

      {/* NAV */}
      <div style={{ background:C.surf, borderBottom:`1px solid ${C.border}`, display:"flex", overflowX:"auto", padding:"0 8px" }}>
        {tabs.map(t => <button key={t.id} onClick={() => setTab(t.id)} style={{ padding:"10px 14px", border:"none", background:"transparent", cursor:"pointer", color:tab===t.id?C.accent:C.muted, fontSize:12, fontWeight:tab===t.id?700:400, borderBottom:tab===t.id?`2px solid ${C.accent}`:"2px solid transparent", display:"flex", alignItems:"center", gap:5, whiteSpace:"nowrap" }}>{t.icon} {t.label}</button>)}
      </div>

      {/* CONTENT */}
      <div style={{ flex:1, overflowY:"auto", padding:"16px 12px", maxWidth:1000, margin:"0 auto", width:"100%" }}>

        {/* ========== DASHBOARD ========== */}
        {tab==="dashboard" && <div className="page">
          {/* Stats */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:14 }}>
            {[
              [weekHours.toFixed(1),"jam","Minggu Ini",C.accent],
              [pendingTasks.length,"tugas","Belum Selesai",C.orange],
              [avgGrade+"%","rata-rata","Nilai",C.green],
              [exams.length,"ujian","Mendatang",C.purple],
            ].map(([v,u,l,c]) => <Card key={l} style={{ padding:14, textAlign:"center" }}>
              <div style={{ fontSize:24, fontWeight:700, color:c, fontFamily:"monospace" }}>{v}</div>
              <div style={{ fontSize:9, color:c+"aa", marginBottom:2 }}>{u}</div>
              <div style={{ fontSize:11, color:C.muted }}>{l}</div>
            </Card>)}
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))", gap:12 }}>
            {/* Today Schedule */}
            <Card>
              <SecTitle>📅 Jadwal Hari Ini</SecTitle>
              {todaySched.length===0
                ? <div style={{ color:C.muted, fontSize:13, textAlign:"center", padding:"20px 0" }}>Tidak ada kelas hari ini 🎉</div>
                : todaySched.map(item => <div key={item.id} style={{ display:"flex", gap:10, padding:"8px 0", borderBottom:`1px solid ${C.border}` }}>
                    <div style={{ width:3, borderRadius:2, background:TYPE_COLORS[item.type]||C.accent, flexShrink:0, minHeight:36 }} />
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:13, fontWeight:600 }}>{item.title}</div>
                      <div style={{ fontSize:11, color:C.muted }}>{item.time}–{item.end} · {item.room}</div>
                    </div>
                    <Badge label={item.type} color={TYPE_COLORS[item.type]||C.accent} />
                  </div>)
              }
            </Card>

            {/* Nearest Exam */}
            {nearestExam && <Card style={{ background:`linear-gradient(135deg,${C.surf},${C.red}11)` }}>
              <SecTitle>🎯 Ujian Terdekat</SecTitle>
              <div style={{ fontSize:16, fontWeight:700, marginBottom:8 }}>{nearestExam.name}</div>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
                <div style={{ fontSize:40, fontWeight:700, color:daysUntil(nearestExam.date)<=7?C.red:C.accent, fontFamily:"monospace" }}>{daysUntil(nearestExam.date)}</div>
                <div style={{ fontSize:12, color:C.muted }}>hari lagi<br/>{nearestExam.date}</div>
              </div>
              <div style={{ fontSize:12, color:C.muted, marginBottom:6 }}>Kesiapan: {nearestExam.readiness}%</div>
              <Bar val={nearestExam.readiness} color={nearestExam.readiness<50?C.red:nearestExam.readiness<75?C.orange:C.green} />
            </Card>}

            {/* Urgent Tasks */}
            <Card>
              <SecTitle>⚡ Tugas Mendesak</SecTitle>
              {pendingTasks.slice(0,4).map(t => <div key={t.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"7px 0", borderBottom:`1px solid ${C.border}` }}>
                <div style={{ width:8, height:8, borderRadius:"50%", background:priorityColor(t.priority), flexShrink:0 }} />
                <div style={{ flex:1, fontSize:13 }}>{t.title}</div>
                {t.deadline && <span style={{ fontSize:10, padding:"2px 7px", borderRadius:8, background:(daysUntil(t.deadline)<=3?C.red:daysUntil(t.deadline)<=7?C.orange:C.accent)+"22", color:daysUntil(t.deadline)<=3?C.red:daysUntil(t.deadline)<=7?C.orange:C.accent, fontWeight:700 }}>{daysUntil(t.deadline)}h</span>}
              </div>)}
              {pendingTasks.length===0 && <div style={{ color:C.muted, fontSize:13, textAlign:"center", padding:"16px 0" }}>Semua tugas selesai! ✅</div>}
            </Card>

            {/* Study Hours */}
            <Card>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
                <SecTitle>📖 Jam Belajar</SecTitle>
                <Btn onClick={() => openModal("studyhours")} color={C.accent} style={{ padding:"5px 12px", fontSize:11 }}>+ Catat</Btn>
              </div>
              <div style={{ fontSize:30, fontWeight:700, color:C.accent, fontFamily:"monospace", marginBottom:4 }}>{weekHours.toFixed(1)}<span style={{ fontSize:14, color:C.muted }}> jam</span></div>
              <div style={{ fontSize:12, color:C.muted, marginBottom:10 }}>7 hari terakhir (target 40 jam)</div>
              <Bar val={weekHours} max={40} color={weekHours>=40?C.green:weekHours>=20?C.orange:C.accent} />
              <div style={{ marginTop:12, display:"flex", flexWrap:"wrap", gap:6 }}>
                {studyHours.slice(-5).reverse().map(h => <span key={h.id} style={{ fontSize:11, padding:"3px 8px", borderRadius:8, background:C.surf2, color:C.muted }}>{h.date}: {h.hours}j</span>)}
              </div>
            </Card>
          </div>
        </div>}

        {/* ========== JADWAL ========== */}
        {tab==="schedule" && <div className="page">
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14, flexWrap:"wrap", gap:8 }}>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
              {TYPES.map(t => <Badge key={t} label={t} color={TYPE_COLORS[t]} />)}
            </div>
            <BtnSolid onClick={() => openModal("sched")}>+ Tambah Jadwal</BtnSolid>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(155px,1fr))", gap:10 }}>
            {[1,2,3,4,5,6].map(day => <Card key={day} style={{ padding:12 }}>
              <div style={{ fontSize:11, fontWeight:700, color:C.accent, marginBottom:10, letterSpacing:1 }}>{DAYS[day].toUpperCase()}</div>
              {schedule.filter(s => s.day===day).sort((a,b) => a.time.localeCompare(b.time)).map(item => <div key={item.id} style={{ padding:"8px 10px", borderRadius:10, marginBottom:8, background:(TYPE_COLORS[item.type]||C.accent)+"18", borderLeft:`3px solid ${TYPE_COLORS[item.type]||C.accent}` }}>
                <div style={{ fontSize:12, fontWeight:600, marginBottom:2 }}>{item.title}</div>
                <div style={{ fontSize:10, color:C.muted }}>{item.time}–{item.end}</div>
                <div style={{ fontSize:10, color:C.muted, marginBottom:6 }}>{item.room}</div>
                <div style={{ display:"flex", gap:5 }}>
                  <button onClick={() => openModal("sched", item)} style={{ fontSize:10, padding:"2px 8px", borderRadius:6, border:"none", background:C.accent+"22", color:C.accent, cursor:"pointer" }}>Edit</button>
                  <button onClick={() => setSchedule(p => p.filter(x => x.id!==item.id))} style={{ fontSize:10, padding:"2px 8px", borderRadius:6, border:"none", background:C.red+"22", color:C.red, cursor:"pointer" }}>Hapus</button>
                </div>
              </div>)}
              {schedule.filter(s=>s.day===day).length===0 && <div style={{ fontSize:11, color:C.dim, textAlign:"center", paddingTop:12 }}>—</div>}
            </Card>)}
          </div>
        </div>}

        {/* ========== TUGAS ========== */}
        {tab==="tasks" && <div className="page">
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14, flexWrap:"wrap", gap:8 }}>
            <div style={{ display:"flex", gap:6 }}>
              {["all","high","medium","low"].map(f => <button key={f} onClick={() => setTaskFilter(f)} style={{ padding:"7px 14px", borderRadius:20, border:"none", cursor:"pointer", background:taskFilter===f?C.accent:C.surf2, color:taskFilter===f?C.bg:C.muted, fontSize:12, fontWeight:600 }}>
                {f==="all"?"Semua":f==="high"?"🔴 Tinggi":f==="medium"?"🟡 Sedang":"🟢 Rendah"}
              </button>)}
            </div>
            <BtnSolid onClick={() => openModal("task")}>+ Tambah Tugas</BtnSolid>
          </div>
          <div style={{ fontSize:12, color:C.muted, marginBottom:10 }}>{filteredTasks.filter(t=>!t.done).length} tugas belum selesai</div>
          {filteredTasks.map(task => <Card key={task.id} style={{ marginBottom:10, opacity:task.done?0.55:1, borderLeft:`3px solid ${priorityColor(task.priority)}` }}>
            <div style={{ display:"flex", alignItems:"flex-start", gap:12 }}>
              <input type="checkbox" checked={task.done} onChange={() => setTasks(p => p.map(t => t.id===task.id?{...t,done:!t.done}:t))} style={{ width:18, height:18, cursor:"pointer", accentColor:C.green, marginTop:2, flexShrink:0 }} />
              <div style={{ flex:1 }}>
                <div style={{ fontSize:14, fontWeight:600, textDecoration:task.done?"line-through":"none", marginBottom:4 }}>{task.title}</div>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap", alignItems:"center" }}>
                  <Badge label={task.category} color={C.purple} />
                  <Badge label={task.priority==="high"?"🔴 Tinggi":task.priority==="medium"?"🟡 Sedang":"🟢 Rendah"} color={priorityColor(task.priority)} />
                  {task.deadline && <Badge label={`${daysUntil(task.deadline)} hari lagi`} color={daysUntil(task.deadline)<=3?C.red:daysUntil(task.deadline)<=7?C.orange:C.accent} />}
                  <span style={{ fontSize:11, color:C.muted }}>~{task.estimatedHours}j</span>
                </div>
              </div>
              <div style={{ display:"flex", gap:6, flexShrink:0 }}>
                <Btn onClick={() => openModal("task", task)} color={C.accent} style={{ padding:"5px 10px", fontSize:11 }}>Edit</Btn>
                <Btn onClick={() => setTasks(p => p.filter(t => t.id!==task.id))} color={C.red} style={{ padding:"5px 10px", fontSize:11 }}>Hapus</Btn>
              </div>
            </div>
          </Card>)}
          {filteredTasks.length===0 && <Card style={{ textAlign:"center", color:C.muted, padding:40 }}>Tidak ada tugas {taskFilter!=="all"?`dengan prioritas ${taskFilter}`:""}</Card>}
        </div>}

        {/* ========== UJIAN ========== */}
        {tab==="exams" && <div className="page">
          <div style={{ display:"flex", justifyContent:"flex-end", marginBottom:14 }}>
            <BtnSolid onClick={() => openModal("exam")}>+ Tambah Ujian</BtnSolid>
          </div>
          {exams.sort((a,b) => new Date(a.date)-new Date(b.date)).map(exam => <Card key={exam.id} style={{ marginBottom:12 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
              <div>
                <div style={{ fontSize:16, fontWeight:700 }}>{exam.name}</div>
                <div style={{ fontSize:12, color:C.muted }}>{exam.date}</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:36, fontWeight:700, fontFamily:"monospace", color:daysUntil(exam.date)<=7?C.red:C.accent }}>{daysUntil(exam.date)}</div>
                <div style={{ fontSize:10, color:C.muted }}>hari lagi</div>
              </div>
            </div>
            <div style={{ fontSize:12, color:C.muted, marginBottom:6, display:"flex", justifyContent:"space-between" }}>
              <span>Kesiapan</span><span style={{ fontWeight:700, color:exam.readiness<50?C.red:exam.readiness<75?C.orange:C.green }}>{exam.readiness}%</span>
            </div>
            <Bar val={exam.readiness} color={exam.readiness<50?C.red:exam.readiness<75?C.orange:C.green} />
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, margin:"10px 0" }}>
              {(exam.topics||[]).map(t => <Badge key={t} label={t} color={C.muted} />)}
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <Btn onClick={() => openModal("exam", exam)} color={C.accent} style={{ padding:"7px 14px" }}>✏️ Edit</Btn>
              <Btn onClick={() => setExams(p => p.filter(e => e.id!==exam.id))} color={C.red} style={{ padding:"7px 14px" }}>🗑 Hapus</Btn>
            </div>
          </Card>)}
          {exams.length===0 && <Card style={{ textAlign:"center", color:C.muted, padding:40 }}>Belum ada ujian. Tap "+ Tambah Ujian"</Card>}
        </div>}

        {/* ========== NILAI ========== */}
        {tab==="grades" && <div className="page">
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
            <div>
              <div style={{ fontSize:28, fontWeight:700, color:C.green, fontFamily:"monospace" }}>{avgGrade}%</div>
              <div style={{ fontSize:12, color:C.muted }}>Rata-rata nilai</div>
            </div>
            <BtnSolid onClick={() => openModal("grade")}>+ Tambah Nilai</BtnSolid>
          </div>
          {grades.sort((a,b) => new Date(b.date)-new Date(a.date)).map(g => {
            const pct = (g.score/g.maxScore*100).toFixed(1);
            const col = pct>=80?C.green:pct>=65?C.orange:C.red;
            return <Card key={g.id} style={{ marginBottom:10 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                <div>
                  <div style={{ fontSize:14, fontWeight:600 }}>{g.subject}</div>
                  <div style={{ fontSize:11, color:C.muted }}>{g.date}</div>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ fontSize:22, fontWeight:700, color:col, fontFamily:"monospace" }}>{pct}%</div>
                  <div style={{ fontSize:13, color:C.muted }}>{g.score}/{g.maxScore}</div>
                  <Btn onClick={() => openModal("grade", g)} color={C.accent} style={{ padding:"5px 10px", fontSize:11 }}>Edit</Btn>
                  <Btn onClick={() => setGrades(p => p.filter(x => x.id!==g.id))} color={C.red} style={{ padding:"5px 10px", fontSize:11 }}>Hapus</Btn>
                </div>
              </div>
              <Bar val={g.score} max={g.maxScore} color={col} />
            </Card>;
          })}
          {grades.length===0 && <Card style={{ textAlign:"center", color:C.muted, padding:40 }}>Belum ada nilai. Tap "+ Tambah Nilai"</Card>}
        </div>}

        {/* ========== FOCUS ========== */}
        {tab==="focus" && <div className="page" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))", gap:14 }}>
          <Card style={{ textAlign:"center", padding:28 }}>
            <SecTitle>🍅 Pomodoro Timer</SecTitle>
            <Pomodoro />
          </Card>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            <Card>
              <SecTitle>🎵 Ambient Sound</SecTitle>
              <div style={{ fontSize:12, color:C.muted, marginBottom:10 }}>Buka di tab baru untuk memutar:</div>
              {[
                ["🌧 Rain + Thunder","https://www.youtube.com/watch?v=nMfPqeZjc2c"],
                ["☕ Café Ambience","https://www.youtube.com/watch?v=h2zkV-l_more"],
                ["🌊 Ocean Waves","https://www.youtube.com/watch?v=WHPEKLQID4U"],
                ["📚 Lo-fi Study","https://www.youtube.com/watch?v=jfKfPfyJRdk"],
              ].map(([label, url]) => <a key={label} href={url} target="_blank" rel="noreferrer" style={{ display:"block", marginBottom:8, padding:"10px 14px", borderRadius:10, background:C.surf2, border:`1px solid ${C.border}`, color:C.text, fontSize:13, textDecoration:"none" }}>{label} ↗</a>)}
            </Card>
            <Card>
              <SecTitle>🏆 Pencapaian</SecTitle>
              {[
                ["🔥","Konsisten 7 Hari",weekHours>=7],
                ["📚","Belajar 20 Jam/Minggu",weekHours>=20],
                ["✅","Selesaikan 5 Tugas",tasks.filter(t=>t.done).length>=5],
                ["🎯","Kesiapan Ujian >75%",exams.some(e=>e.readiness>=75)],
              ].map(([icon,label,done]) => <div key={label} style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 0", borderBottom:`1px solid ${C.border}`, opacity:done?1:0.4 }}>
                <span style={{ fontSize:18 }}>{icon}</span>
                <span style={{ fontSize:13, flex:1 }}>{label}</span>
                <span style={{ fontSize:12, color:done?C.green:C.muted }}>{done?"✓":"—"}</span>
              </div>)}
            </Card>
          </div>
        </div>}

        {/* ========== WELLNESS ========== */}
        {tab==="wellness" && <div className="page" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:14 }}>
          <Card>
            <SecTitle>😊 Mood & Energi Hari Ini</SecTitle>
            <div style={{ marginBottom:20 }}>
              <div style={{ fontSize:13, color:C.muted, marginBottom:10 }}>Mood kamu hari ini?</div>
              <div style={{ display:"flex", gap:8, justifyContent:"center" }}>
                {["😩","😔","😐","🙂","😄"].map((e,i) => <button key={i} onClick={() => setMood(i+1)} style={{ fontSize:28, background:"none", border:"none", cursor:"pointer", opacity:mood===i+1?1:0.3, transform:mood===i+1?"scale(1.3)":"scale(1)", transition:"all 0.2s" }}>{e}</button>)}
              </div>
            </div>
            <div>
              <div style={{ fontSize:13, color:C.muted, marginBottom:10 }}>Level energi?</div>
              <div style={{ display:"flex", gap:8, justifyContent:"center" }}>
                {[1,2,3,4,5].map(n => <button key={n} onClick={() => setEnergy(n)} style={{ width:38, height:38, borderRadius:10, border:"none", background:energy>=n?C.green:C.border, cursor:"pointer", fontSize:16, transition:"all 0.2s" }}>⚡</button>)}
              </div>
            </div>
          </Card>

          <Card style={{ border:`2px solid ${burnoutColor}33` }}>
            <SecTitle color={burnoutColor}>⚠️ Burnout Monitor</SecTitle>
            <div style={{ textAlign:"center", marginBottom:16 }}>
              <div style={{ fontSize:40, marginBottom:4 }}>{burnoutLevel>=4?"🔴":burnoutLevel>=2?"🟡":"🟢"}</div>
              <div style={{ fontSize:18, fontWeight:700, color:burnoutColor }}>Risiko {burnoutRisk}</div>
              <div style={{ fontSize:12, color:C.muted, marginTop:4 }}>Berdasarkan jadwal, mood & energi kamu</div>
            </div>
            <div style={{ padding:12, borderRadius:12, background:burnoutColor+"15", border:`1px solid ${burnoutColor}33` }}>
              <div style={{ fontSize:12, color:burnoutColor, lineHeight:1.7 }}>
                {burnoutLevel>=4 ? "⛔ Risiko tinggi! Kurangi jadwal, ambil libur, dan tidur cukup." : burnoutLevel>=2 ? "⚠️ Perhatikan istirahat. Jangan belajar >10 malam." : "✅ Kamu baik-baik saja. Pertahankan ritme ini!"}
              </div>
            </div>
            <div style={{ marginTop:12, display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
              {[["📅 Jadwal/minggu",weekSched+" item"],["😊 Mood",["","😩","😔","😐","🙂","😄"][mood]],["⚡ Energi",energy+"/5"],["📖 Jam belajar",weekHours.toFixed(1)+"j"]].map(([k,v]) => <div key={k} style={{ padding:"8px 10px", background:C.surf2, borderRadius:10, textAlign:"center" }}>
                <div style={{ fontSize:10, color:C.muted }}>{k}</div>
                <div style={{ fontSize:14, fontWeight:600, marginTop:2 }}>{v}</div>
              </div>)}
            </div>
          </Card>

          <Card>
            <SecTitle>😴 Tips Wellness</SecTitle>
            {[
              ["💤","Tidur 7-8 jam setiap malam"],
              ["🏃","Olahraga ringan 20 menit/hari"],
              ["🍎","Makan teratur, hindari skip makan"],
              ["💧","Minum air cukup, min 2L/hari"],
              ["🧘","Istirahat 10 menit tiap 1 jam belajar"],
              ["📵","Kurangi screen time sebelum tidur"],
            ].map(([icon,tip]) => <div key={tip} style={{ display:"flex", gap:10, padding:"8px 0", borderBottom:`1px solid ${C.border}`, fontSize:13 }}>
              <span>{icon}</span><span style={{ color:C.text }}>{tip}</span>
            </div>)}
          </Card>
        </div>}

      </div>

      {/* ===== MODALS ===== */}
      {modal==="sched" && <Modal title={editing?"Edit Jadwal":"Tambah Jadwal"} onClose={() => setModal(null)}>
        <Field label="Nama Mata Kuliah *" value={sf.title} onChange={v=>setSf(p=>({...p,title:v}))} />
        <Field label="Hari" value={sf.day} onChange={v=>setSf(p=>({...p,day:Number(v)}))} opts={["1","2","3","4","5","6"]} />
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          <Field label="Jam Mulai" value={sf.time} onChange={v=>setSf(p=>({...p,time:v}))} type="time" />
          <Field label="Jam Selesai" value={sf.end} onChange={v=>setSf(p=>({...p,end:v}))} type="time" />
        </div>
        <Field label="Tipe" value={sf.type} onChange={v=>setSf(p=>({...p,type:v}))} opts={TYPES} />
        <Field label="Ruangan / Lokasi" value={sf.room} onChange={v=>setSf(p=>({...p,room:v}))} />
        <BtnSolid onClick={saveSched} style={{ width:"100%", padding:12 }}>{editing?"Simpan Perubahan":"Tambah Jadwal"}</BtnSolid>
      </Modal>}

      {modal==="task" && <Modal title={editing?"Edit Tugas":"Tambah Tugas"} onClose={() => setModal(null)}>
        <Field label="Nama Tugas *" value={tf.title} onChange={v=>setTf(p=>({...p,title:v}))} />
        <Field label="Deadline" value={tf.deadline} onChange={v=>setTf(p=>({...p,deadline:v}))} type="date" />
        <Field label="Kategori" value={tf.category} onChange={v=>setTf(p=>({...p,category:v}))} opts={CATS} />
        <Field label="Prioritas" value={tf.priority} onChange={v=>setTf(p=>({...p,priority:v}))} opts={["high","medium","low"]} />
        <Field label="Estimasi Waktu (jam)" value={tf.estimatedHours} onChange={v=>setTf(p=>({...p,estimatedHours:Number(v)}))} type="number" min="0.5" max="20" />
        <BtnSolid onClick={saveTask} style={{ width:"100%", padding:12 }}>{editing?"Simpan Perubahan":"Tambah Tugas"}</BtnSolid>
      </Modal>}

      {modal==="exam" && <Modal title={editing?"Edit Ujian":"Tambah Ujian"} onClose={() => setModal(null)}>
        <Field label="Nama Ujian *" value={ef.name} onChange={v=>setEf(p=>({...p,name:v}))} />
        <Field label="Tanggal Ujian" value={ef.date} onChange={v=>setEf(p=>({...p,date:v}))} type="date" />
        <Field label="Topik (pisah dengan koma)" value={ef.topics} onChange={v=>setEf(p=>({...p,topics:v}))} />
        <div style={{ marginBottom:12 }}>
          <div style={{ fontSize:12, color:C.muted, marginBottom:5 }}>Kesiapan: <strong>{ef.readiness}%</strong></div>
          <input type="range" min={0} max={100} value={ef.readiness} onChange={e=>setEf(p=>({...p,readiness:Number(e.target.value)}))} style={{ width:"100%", accentColor:C.accent }} />
        </div>
        <BtnSolid onClick={saveExam} style={{ width:"100%", padding:12 }}>{editing?"Simpan Perubahan":"Tambah Ujian"}</BtnSolid>
      </Modal>}

      {modal==="grade" && <Modal title={editing?"Edit Nilai":"Tambah Nilai"} onClose={() => setModal(null)}>
        <Field label="Mata Kuliah *" value={gf.subject} onChange={v=>setGf(p=>({...p,subject:v}))} />
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          <Field label="Nilai" value={gf.score} onChange={v=>setGf(p=>({...p,score:Number(v)}))} type="number" min="0" max="100" />
          <Field label="Nilai Maks" value={gf.maxScore} onChange={v=>setGf(p=>({...p,maxScore:Number(v)}))} type="number" min="1" />
        </div>
        <Field label="Tanggal" value={gf.date} onChange={v=>setGf(p=>({...p,date:v}))} type="date" />
        <BtnSolid onClick={saveGrade} style={{ width:"100%", padding:12 }}>{editing?"Simpan Perubahan":"Tambah Nilai"}</BtnSolid>
      </Modal>}

      {modal==="studyhours" && <Modal title="Catat Jam Belajar" onClose={() => setModal(null)}>
        <Field label="Jam Belajar Hari Ini" value={shf.hours} onChange={v=>setShf(p=>({...p,hours:v}))} type="number" min="0.5" max="24" />
        <Field label="Tanggal" value={shf.date} onChange={v=>setShf(p=>({...p,date:v}))} type="date" />
        <BtnSolid onClick={saveStudyHours} style={{ width:"100%", padding:12 }}>Simpan</BtnSolid>
      </Modal>}

    </div>
  );
}
