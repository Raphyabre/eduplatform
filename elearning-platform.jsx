import { useState, useEffect, useRef } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');`;

const C = {
  bg0: "#060C1A",
  bg1: "#0A1020",
  bg2: "#0F1729",
  card: "#111B2E",
  card2: "#162034",
  border: "rgba(0,200,255,0.08)",
  border2: "rgba(0,200,255,0.16)",
  cyan: "#00CFFF",
  cyanDim: "rgba(0,207,255,0.12)",
  cyanGlow: "rgba(0,207,255,0.25)",
  amber: "#FFB020",
  amberDim: "rgba(255,176,32,0.12)",
  green: "#00E5A0",
  greenDim: "rgba(0,229,160,0.12)",
  red: "#FF5470",
  redDim: "rgba(255,84,112,0.12)",
  purple: "#A855F7",
  purpleDim: "rgba(168,85,247,0.12)",
  t1: "#EEF2FF",
  t2: "#8B9EC7",
  t3: "#4A5A7A",
};

const S = {
  app: {
    fontFamily: "'DM Sans', sans-serif",
    background: C.bg0,
    color: C.t1,
    minHeight: "100vh",
    position: "relative",
  },
  heading: { fontFamily: "'Syne', sans-serif", fontWeight: 700 },
};

const courses = [
  { id:1, title:"Intelligence Artificielle & Machine Learning", instructor:"Dr. Tkatek", category:"IA", progress:72, enrolled:148, duration:"40h", level:"Avancé", color:C.cyan, icon:"🤖", description:"Deep learning, réseaux de neurones, NLP et computer vision avec PyTorch et TensorFlow.", modules:12, rating:4.9, hasQuiz:true },
  { id:2, title:"Big Data & Architecture Distribuée", instructor:"Dr. Benali", category:"Big Data", progress:45, enrolled:112, duration:"35h", level:"Intermédiaire", color:C.amber, icon:"📊", description:"Hadoop, Spark, Kafka et pipelines de données à grande échelle.", modules:10, rating:4.7, hasQuiz:true },
  { id:3, title:"Cybersécurité & Ethical Hacking", instructor:"Dr. Mansouri", category:"Sécurité", progress:88, enrolled:95, duration:"50h", level:"Avancé", color:C.red, icon:"🛡️", description:"Pentest, CTF, analyse de malwares et forensique numérique.", modules:15, rating:4.8, hasQuiz:true },
  { id:4, title:"Développement Web & CMS", instructor:"Prof. Tkatek", category:"Web", progress:30, enrolled:200, duration:"30h", level:"Débutant", color:C.green, icon:"💻", description:"WordPress, Python Flask, HTML/CSS/JS — du prototype au déploiement.", modules:8, rating:4.6, hasQuiz:true },
  { id:5, title:"Cloud Computing & DevOps", instructor:"Dr. Rachidi", category:"Cloud", progress:0, enrolled:88, duration:"45h", level:"Intermédiaire", color:C.purple, icon:"☁️", description:"AWS, Docker, Kubernetes et CI/CD pipelines.", modules:14, rating:4.8, hasQuiz:false },
  { id:6, title:"Blockchain & Web3", instructor:"Dr. Amrani", category:"Blockchain", progress:0, enrolled:67, duration:"25h", level:"Avancé", color:"#FF6B6B", icon:"⛓️", description:"Ethereum, Solidity, smart contracts et DeFi.", modules:9, rating:4.5, hasQuiz:false },
];

const quizQuestions = [
  { q:"Quel algorithme est utilisé pour entraîner un réseau de neurones ?", opts:["Gradient Descent","Quicksort","Dijkstra","RSA"], ans:0 },
  { q:"Que signifie 'overfitting' en Machine Learning ?", opts:["Sous-apprentissage","Sur-apprentissage sur données d'entraînement","Erreur de compilation","Manque de données"], ans:1 },
  { q:"Quel framework Python est le plus utilisé pour le Deep Learning ?", opts:["Django","Flask","TensorFlow/PyTorch","NumPy"], ans:2 },
  { q:"Qu'est-ce que la validation croisée (cross-validation) ?", opts:["Technique de régularisation","Méthode d'évaluation sur k sous-ensembles","Type de réseau de neurones","Algorithme de clustering"], ans:1 },
  { q:"Quelle métrique mesure la proportion de vrais positifs parmi les prédictions positives ?", opts:["Recall","Accuracy","Precision","F1-Score"], ans:2 },
];

const students = [
  { id:1, name:"Hamza El Idrissi", email:"h.elidrissi@etu.ibntofail.ac.ma", avg:16.5, progress:68, joined:"Sept 2024", courses:[1,2,3], avatar:"HE" },
  { id:2, name:"Fatima Zahra Ouali", email:"f.ouali@etu.ibntofail.ac.ma", avg:18.2, progress:85, joined:"Sept 2024", courses:[1,2,4], avatar:"FO" },
  { id:3, name:"Yassine Benchekroun", email:"y.benchekroun@etu.ibntofail.ac.ma", avg:14.8, progress:52, joined:"Sept 2024", courses:[2,3,5], avatar:"YB" },
  { id:4, name:"Sara Amrani", email:"s.amrani@etu.ibntofail.ac.ma", avg:17.1, progress:74, joined:"Sept 2024", courses:[1,3,4], avatar:"SA" },
  { id:5, name:"Mehdi Touhami", email:"m.touhami@etu.ibntofail.ac.ma", avg:15.9, progress:61, joined:"Sept 2024", courses:[1,2], avatar:"MT" },
];

const grades = [
  { course:"IA & Machine Learning", note:17, coeff:4, quizNote:18.5 },
  { course:"Big Data", note:15.5, coeff:3, quizNote:14 },
  { course:"Cybersécurité", note:18, coeff:4, quizNote:19 },
  { course:"Développement Web & CMS", note:13, coeff:2, quizNote:null },
];

function Badge({ children, color, bg }) {
  return (
    <span style={{ background: bg || "rgba(0,207,255,0.12)", color: color || C.cyan, fontSize:11, fontWeight:600, padding:"3px 10px", borderRadius:20, letterSpacing:"0.5px", textTransform:"uppercase", fontFamily:"'Syne',sans-serif" }}>
      {children}
    </span>
  );
}

function Avatar({ initials, size=36, color=C.cyan }) {
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", background:`rgba(${color===C.cyan?"0,207,255":color===C.amber?"255,176,32":"168,85,247"},0.15)`, border:`1.5px solid ${color}30`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:size*0.35, color:color, flexShrink:0 }}>
      {initials}
    </div>
  );
}

function StatCard({ label, value, icon, color, sub }) {
  return (
    <div style={{ background:C.card, border:`1px solid ${color}20`, borderRadius:14, padding:"20px 22px", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:-10, right:-10, fontSize:50, opacity:0.06 }}>{icon}</div>
      <div style={{ fontSize:12, color:C.t2, marginBottom:6, textTransform:"uppercase", letterSpacing:"0.8px", fontWeight:500 }}>{label}</div>
      <div style={{ fontSize:28, fontWeight:800, color, fontFamily:"'Syne',sans-serif" }}>{value}</div>
      {sub && <div style={{ fontSize:11, color:C.t3, marginTop:4 }}>{sub}</div>}
    </div>
  );
}

function ProgressBar({ value, color=C.cyan, height=6 }) {
  return (
    <div style={{ height, background:"rgba(255,255,255,0.06)", borderRadius:99, overflow:"hidden" }}>
      <div style={{ height:"100%", width:`${value}%`, background:`linear-gradient(90deg, ${color}, ${color}cc)`, borderRadius:99, transition:"width 0.6s ease" }} />
    </div>
  );
}

function Btn({ children, onClick, variant="primary", small, style:st }) {
  const base = { fontFamily:"'Syne',sans-serif", fontWeight:600, borderRadius:10, cursor:"pointer", border:"none", transition:"all 0.2s", letterSpacing:"0.3px", display:"inline-flex", alignItems:"center", gap:6, ...st };
  const variants = {
    primary: { background:`linear-gradient(135deg, ${C.cyan}, #0099CC)`, color:"#000", padding: small?"8px 16px":"11px 22px", fontSize: small?12:14 },
    ghost: { background:"transparent", color:C.t2, padding: small?"8px 16px":"11px 22px", fontSize: small?12:14, border:`1px solid ${C.border2}` },
    danger: { background:C.redDim, color:C.red, padding: small?"8px 16px":"11px 22px", fontSize: small?12:14, border:`1px solid ${C.red}30` },
    amber: { background:C.amberDim, color:C.amber, padding: small?"8px 16px":"11px 22px", fontSize: small?12:14, border:`1px solid ${C.amber}30` },
  };
  return <button style={{...base,...variants[variant]}} onClick={onClick}>{children}</button>;
}

function CourseCard({ course, onClick }) {
  const prog = course.progress;
  return (
    <div onClick={onClick} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, padding:22, cursor:"pointer", transition:"all 0.25s", position:"relative", overflow:"hidden" }}
      onMouseEnter={e=>{ e.currentTarget.style.border=`1px solid ${course.color}40`; e.currentTarget.style.transform="translateY(-2px)"; }}
      onMouseLeave={e=>{ e.currentTarget.style.border=`1px solid ${C.border}`; e.currentTarget.style.transform="translateY(0)"; }}>
      <div style={{ position:"absolute", top:0, right:0, width:80, height:80, background:`radial-gradient(circle, ${course.color}15, transparent 70%)`, borderRadius:"0 16px 0 80px" }} />
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
        <div style={{ fontSize:32 }}>{course.icon}</div>
        <Badge color={course.color} bg={`${course.color}15`}>{course.category}</Badge>
      </div>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:15, marginBottom:6, lineHeight:1.4 }}>{course.title}</div>
      <div style={{ fontSize:12, color:C.t2, marginBottom:14 }}>{course.instructor} · {course.modules} modules · {course.duration}</div>
      {prog > 0 ? (
        <>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
            <span style={{ fontSize:11, color:C.t2 }}>Progression</span>
            <span style={{ fontSize:11, color:course.color, fontWeight:700 }}>{prog}%</span>
          </div>
          <ProgressBar value={prog} color={course.color} />
        </>
      ) : (
        <div style={{ fontSize:12, color:C.t3 }}>⭐ {course.rating} · {course.enrolled} étudiants inscrits</div>
      )}
    </div>
  );
}

function LoginPage({ onLogin }) {
  const [role, setRole] = useState(null);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const roles = [
    { id:"student", label:"Étudiant", icon:"🎓", color:C.cyan, demo:"hamza@etu.ibntofail.ac.ma" },
    { id:"instructor", label:"Formateur", icon:"👨‍🏫", color:C.amber, demo:"tkatek@ibntofail.ac.ma" },
    { id:"admin", label:"Administrateur", icon:"⚙️", color:C.purple, demo:"admin@ibntofail.ac.ma" },
  ];

  return (
    <div style={{ minHeight:"100vh", background:C.bg0, display:"flex", alignItems:"center", justifyContent:"center", padding:24, position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:"10%", left:"5%", width:300, height:300, background:`radial-gradient(circle, ${C.cyan}08, transparent 70%)`, pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:"15%", right:"8%", width:250, height:250, background:`radial-gradient(circle, ${C.purple}08, transparent 70%)`, pointerEvents:"none" }} />

      <div style={{ width:"100%", maxWidth:460, position:"relative", zIndex:1 }}>
        <div style={{ textAlign:"center", marginBottom:40 }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:10, background:C.cyanDim, border:`1px solid ${C.border2}`, borderRadius:12, padding:"8px 18px", marginBottom:24 }}>
            <span style={{ fontSize:20 }}>🎓</span>
            <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:13, color:C.cyan, letterSpacing:"0.5px" }}>LUS IABDCyS</span>
          </div>
          <h1 style={{ ...S.heading, fontSize:32, margin:0, marginBottom:8, background:`linear-gradient(135deg, ${C.t1}, ${C.cyan})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
            EduPlatform
          </h1>
          <p style={{ color:C.t2, fontSize:14, margin:0 }}>Ibn Tofaïl University · Faculté des Sciences</p>
        </div>

        <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:20, padding:32 }}>
          <p style={{ fontSize:13, color:C.t2, marginBottom:16, fontWeight:500 }}>Sélectionnez votre rôle</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:28 }}>
            {roles.map(r => (
              <div key={r.id} onClick={() => { setRole(r); setEmail(r.demo); setPass("••••••••"); }}
                style={{ background: role?.id===r.id ? `${r.color}18` : C.bg2, border:`1.5px solid ${role?.id===r.id ? r.color : C.border}`, borderRadius:12, padding:"14px 8px", textAlign:"center", cursor:"pointer", transition:"all 0.2s" }}>
                <div style={{ fontSize:24, marginBottom:6 }}>{r.icon}</div>
                <div style={{ fontSize:11, fontFamily:"'Syne',sans-serif", fontWeight:700, color: role?.id===r.id ? r.color : C.t2 }}>{r.label}</div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom:14 }}>
            <label style={{ fontSize:12, color:C.t2, display:"block", marginBottom:6, fontWeight:500 }}>Email</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="votre@email.ac.ma"
              style={{ width:"100%", background:C.bg2, border:`1px solid ${C.border2}`, borderRadius:10, padding:"11px 14px", color:C.t1, fontSize:14, boxSizing:"border-box", outline:"none", fontFamily:"'DM Sans',sans-serif" }} />
          </div>
          <div style={{ marginBottom:24 }}>
            <label style={{ fontSize:12, color:C.t2, display:"block", marginBottom:6, fontWeight:500 }}>Mot de passe</label>
            <input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••••"
              style={{ width:"100%", background:C.bg2, border:`1px solid ${C.border2}`, borderRadius:10, padding:"11px 14px", color:C.t1, fontSize:14, boxSizing:"border-box", outline:"none", fontFamily:"'DM Sans',sans-serif" }} />
          </div>

          <button onClick={() => role && onLogin(role.id)}
            style={{ width:"100%", padding:"13px", background: role ? `linear-gradient(135deg, ${C.cyan}, #0099CC)` : C.bg2, border:"none", borderRadius:12, color: role ? "#000" : C.t3, fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:14, cursor: role ? "pointer" : "default", transition:"all 0.2s", letterSpacing:"0.3px" }}>
            {role ? `Connexion en tant que ${role.label}` : "Choisissez un rôle d'abord"}
          </button>
        </div>

        <p style={{ textAlign:"center", color:C.t3, fontSize:12, marginTop:18 }}>
          Université Ibn Tofaïl · Année universitaire 2025-2026
        </p>
      </div>
    </div>
  );
}

function Sidebar({ view, setView, role, onLogout }) {
  const studentNav = [
    { id:"dashboard", icon:"⊞", label:"Tableau de bord" },
    { id:"courses", icon:"📚", label:"Mes cours" },
    { id:"grades", icon:"📊", label:"Notes & résultats" },
    { id:"schedule", icon:"📅", label:"Planning" },
  ];
  const instructorNav = [
    { id:"dashboard", icon:"⊞", label:"Tableau de bord" },
    { id:"my-courses", icon:"📚", label:"Mes cours" },
    { id:"students", icon:"👥", label:"Étudiants" },
    { id:"add-course", icon:"➕", label:"Nouveau cours" },
  ];
  const adminNav = [
    { id:"dashboard", icon:"⊞", label:"Vue globale" },
    { id:"users", icon:"👥", label:"Utilisateurs" },
    { id:"all-courses", icon:"📚", label:"Tous les cours" },
    { id:"analytics", icon:"📈", label:"Analytics" },
  ];
  const nav = role==="student" ? studentNav : role==="instructor" ? instructorNav : adminNav;
  const roleColor = role==="student" ? C.cyan : role==="instructor" ? C.amber : C.purple;

  return (
    <div style={{ width:220, background:C.bg1, borderRight:`1px solid ${C.border}`, display:"flex", flexDirection:"column", padding:"24px 0", flexShrink:0 }}>
      <div style={{ padding:"0 20px 24px", borderBottom:`1px solid ${C.border}` }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:22 }}>🎓</span>
          <div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:14, color:C.t1 }}>EduPlatform</div>
            <div style={{ fontSize:10, color:C.t3 }}>LUS IABDCyS</div>
          </div>
        </div>
      </div>

      <div style={{ padding:"20px 12px", flex:1 }}>
        {nav.map(item => (
          <div key={item.id} onClick={() => setView(item.id)}
            style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px", borderRadius:10, cursor:"pointer", marginBottom:2, background: view===item.id ? `${roleColor}15` : "transparent", color: view===item.id ? roleColor : C.t2, fontWeight: view===item.id ? 600 : 400, fontSize:13, transition:"all 0.15s" }}
            onMouseEnter={e=>{ if(view!==item.id) e.currentTarget.style.background="rgba(255,255,255,0.04)"; }}
            onMouseLeave={e=>{ if(view!==item.id) e.currentTarget.style.background="transparent"; }}>
            <span style={{ fontSize:16 }}>{item.icon}</span>
            {item.label}
          </div>
        ))}
      </div>

      <div style={{ padding:"16px 20px", borderTop:`1px solid ${C.border}` }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
          <Avatar initials={role==="student"?"HE":role==="instructor"?"ST":"AD"} size={34} color={roleColor} />
          <div>
            <div style={{ fontSize:13, fontWeight:600, color:C.t1 }}>{role==="student"?"Hamza El I.":role==="instructor"?"Prof. Tkatek":"Admin"}</div>
            <div style={{ fontSize:10, color:roleColor, fontWeight:600, textTransform:"uppercase", fontFamily:"'Syne',sans-serif" }}>{role==="student"?"Étudiant":role==="instructor"?"Formateur":"Administrateur"}</div>
          </div>
        </div>
        <button onClick={onLogout} style={{ width:"100%", background:C.redDim, border:`1px solid ${C.red}25`, borderRadius:8, padding:"8px", color:C.red, fontSize:12, fontFamily:"'Syne',sans-serif", fontWeight:600, cursor:"pointer" }}>
          Déconnexion
        </button>
      </div>
    </div>
  );
}

function StudentDashboard() {
  return (
    <div style={{ padding:32 }}>
      <div style={{ marginBottom:28 }}>
        <h2 style={{ ...S.heading, fontSize:22, margin:0, marginBottom:4 }}>Bonjour, Hamza 👋</h2>
        <p style={{ color:C.t2, margin:0, fontSize:14 }}>Continuez là où vous vous êtes arrêté.</p>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:32 }}>
        <StatCard label="Cours inscrits" value="4" icon="📚" color={C.cyan} sub="2 en cours" />
        <StatCard label="Progression moy." value="59%" icon="📈" color={C.amber} sub="+12% ce mois" />
        <StatCard label="Moyenne générale" value="16.4" icon="⭐" color={C.green} sub="sur 20" />
        <StatCard label="Quiz complétés" value="8" icon="✅" color={C.purple} sub="2 en attente" />
      </div>
      <h3 style={{ ...S.heading, fontSize:16, marginBottom:16 }}>Reprendre l'apprentissage</h3>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16 }}>
        {courses.filter(c=>c.progress>0).map(c => (
          <div key={c.id} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, padding:20, display:"flex", gap:16, alignItems:"center" }}>
            <div style={{ fontSize:36, flexShrink:0 }}>{c.icon}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:14, marginBottom:4 }}>{c.title}</div>
              <div style={{ fontSize:12, color:C.t2, marginBottom:10 }}>{c.modules} modules · {c.duration}</div>
              <ProgressBar value={c.progress} color={c.color} />
              <div style={{ fontSize:11, color:c.color, fontWeight:700, marginTop:5 }}>{c.progress}% complété</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CoursesView({ onSelectCourse }) {
  const [filter, setFilter] = useState("Tous");
  const cats = ["Tous","IA","Big Data","Sécurité","Web","Cloud","Blockchain"];
  const filtered = filter==="Tous" ? courses : courses.filter(c=>c.category===filter);
  return (
    <div style={{ padding:32 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <h2 style={{ ...S.heading, fontSize:22, margin:0 }}>Catalogue des cours</h2>
        <div style={{ display:"flex", gap:6 }}>
          {cats.map(c => (
            <button key={c} onClick={()=>setFilter(c)}
              style={{ padding:"6px 14px", borderRadius:20, border:`1px solid ${filter===c?C.cyan:C.border2}`, background: filter===c?C.cyanDim:"transparent", color: filter===c?C.cyan:C.t2, fontSize:12, fontFamily:"'Syne',sans-serif", fontWeight:600, cursor:"pointer" }}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
        {filtered.map(c => <CourseCard key={c.id} course={c} onClick={()=>onSelectCourse(c)} />)}
      </div>
    </div>
  );
}

function CourseDetail({ course, onBack, onStartQuiz }) {
  const [tab, setTab] = useState("overview");
  const moduleList = Array.from({length:course.modules},(_,i)=>({
    n:i+1, title:[
      "Introduction et fondamentaux","Concepts clés et théorie","Installation et environnement",
      "Premiers exercices pratiques","Algorithmes avancés","Projet intermédiaire",
      "Optimisation et bonnes pratiques","Cas d'usage réels","Sécurité et robustesse",
      "Architecture et déploiement","Tests et validation","Projet final"
    ][i]||`Module ${i+1}`,
    done:i < Math.floor(course.modules*(course.progress/100)), duration:`${Math.floor(Math.random()*3+1)}h${["00","30"][i%2]}`
  }));

  return (
    <div style={{ padding:32 }}>
      <button onClick={onBack} style={{ background:"transparent", border:"none", color:C.t2, cursor:"pointer", fontSize:13, marginBottom:20, display:"flex", alignItems:"center", gap:6, padding:0, fontFamily:"'DM Sans',sans-serif" }}>
        ← Retour aux cours
      </button>
      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:20, padding:28, marginBottom:24, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-40, right:-40, width:200, height:200, background:`radial-gradient(circle, ${course.color}15, transparent 70%)` }} />
        <div style={{ display:"flex", gap:20, alignItems:"flex-start" }}>
          <div style={{ fontSize:56 }}>{course.icon}</div>
          <div style={{ flex:1 }}>
            <div style={{ display:"flex", gap:8, marginBottom:10 }}>
              <Badge color={course.color} bg={`${course.color}15`}>{course.category}</Badge>
              <Badge color={C.t2} bg={C.bg2}>{course.level}</Badge>
              <Badge color={C.green} bg={C.greenDim}>{course.modules} modules</Badge>
            </div>
            <h2 style={{ ...S.heading, fontSize:22, margin:0, marginBottom:8 }}>{course.title}</h2>
            <p style={{ color:C.t2, fontSize:14, margin:0, marginBottom:16 }}>{course.description}</p>
            <div style={{ display:"flex", gap:20 }}>
              <span style={{ fontSize:13, color:C.t2 }}>👨‍🏫 {course.instructor}</span>
              <span style={{ fontSize:13, color:C.t2 }}>⏱️ {course.duration}</span>
              <span style={{ fontSize:13, color:C.t2 }}>⭐ {course.rating}/5</span>
              <span style={{ fontSize:13, color:C.t2 }}>👥 {course.enrolled} étudiants</span>
            </div>
          </div>
          <div style={{ textAlign:"right" }}>
            {course.progress > 0 && (
              <div style={{ marginBottom:14 }}>
                <div style={{ fontSize:28, fontWeight:800, color:course.color, fontFamily:"'Syne',sans-serif" }}>{course.progress}%</div>
                <div style={{ fontSize:11, color:C.t2 }}>complété</div>
              </div>
            )}
            {course.hasQuiz && <Btn onClick={onStartQuiz} variant="primary">Lancer le quiz →</Btn>}
          </div>
        </div>
        {course.progress > 0 && <div style={{ marginTop:18 }}><ProgressBar value={course.progress} color={course.color} height={8} /></div>}
      </div>

      <div style={{ display:"flex", gap:6, marginBottom:20 }}>
        {["overview","modules","ressources"].map(t => (
          <button key={t} onClick={()=>setTab(t)}
            style={{ padding:"8px 18px", borderRadius:10, border:`1px solid ${tab===t?course.color:C.border}`, background: tab===t?`${course.color}15`:"transparent", color: tab===t?course.color:C.t2, fontSize:12, fontFamily:"'Syne',sans-serif", fontWeight:600, cursor:"pointer", textTransform:"capitalize" }}>
            {t==="overview"?"Aperçu":t==="modules"?"Modules":t==="ressources"?"Ressources"}
          </button>
        ))}
      </div>

      {tab==="modules" && (
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {moduleList.map(m => (
            <div key={m.n} style={{ background:C.card, border:`1px solid ${m.done?course.color+"30":C.border}`, borderRadius:12, padding:"14px 18px", display:"flex", alignItems:"center", gap:14 }}>
              <div style={{ width:28, height:28, borderRadius:"50%", background: m.done?`${course.color}20`:"transparent", border:`1.5px solid ${m.done?course.color:C.border2}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, color:m.done?course.color:C.t3, flexShrink:0, fontWeight:700 }}>
                {m.done?"✓":m.n}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:600, color:m.done?C.t1:C.t2 }}>{m.title}</div>
              </div>
              <div style={{ fontSize:11, color:C.t3 }}>{m.duration}</div>
              {m.done && <Badge color={course.color} bg={`${course.color}15`}>Terminé</Badge>}
            </div>
          ))}
        </div>
      )}
      {tab==="overview" && (
        <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, padding:24 }}>
          <h3 style={{ ...S.heading, fontSize:16, marginBottom:12 }}>À propos de ce cours</h3>
          <p style={{ color:C.t2, fontSize:14, lineHeight:1.7 }}>{course.description} Ce cours intensif couvre les fondements théoriques et pratiques, avec des exercices réels et des projets concrets pour valider vos acquis.</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginTop:20 }}>
            <div style={{ background:C.bg2, borderRadius:10, padding:16, textAlign:"center" }}>
              <div style={{ fontSize:22, fontWeight:800, color:course.color, fontFamily:"'Syne',sans-serif" }}>{course.modules}</div>
              <div style={{ fontSize:12, color:C.t2, marginTop:4 }}>Modules</div>
            </div>
            <div style={{ background:C.bg2, borderRadius:10, padding:16, textAlign:"center" }}>
              <div style={{ fontSize:22, fontWeight:800, color:course.color, fontFamily:"'Syne',sans-serif" }}>{course.duration}</div>
              <div style={{ fontSize:12, color:C.t2, marginTop:4 }}>Durée totale</div>
            </div>
            <div style={{ background:C.bg2, borderRadius:10, padding:16, textAlign:"center" }}>
              <div style={{ fontSize:22, fontWeight:800, color:course.color, fontFamily:"'Syne',sans-serif" }}>{course.rating}</div>
              <div style={{ fontSize:12, color:C.t2, marginTop:4 }}>Note ⭐</div>
            </div>
          </div>
        </div>
      )}
      {tab==="ressources" && (
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {["Slides du cours (PDF)","Exercices pratiques (ZIP)","Jeu de données d'entraînement","Documentation officielle","Code source des exemples"].map((r,i) => (
            <div key={i} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:"14px 20px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <span style={{ fontSize:20 }}>{["📄","🗜️","📊","📖","💾"][i]}</span>
                <span style={{ fontSize:13, color:C.t1 }}>{r}</span>
              </div>
              <Btn small variant="ghost">Télécharger</Btn>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function QuizView({ course, onFinish }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);

  const q = quizQuestions[step];
  const score = Object.entries(answers).filter(([i,a])=>quizQuestions[i].ans===a).length;
  const noteOn20 = ((score/quizQuestions.length)*20).toFixed(1);

  if(done) {
    const passed = score >= 3;
    return (
      <div style={{ padding:32, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:"60vh" }}>
        <div style={{ fontSize:64, marginBottom:16 }}>{passed?"🏆":"📚"}</div>
        <h2 style={{ ...S.heading, fontSize:28, margin:0, marginBottom:8, color: passed?C.green:C.amber }}>
          {passed?"Félicitations !":"Continuez vos efforts !"}
        </h2>
        <p style={{ color:C.t2, fontSize:15, marginBottom:24 }}>Quiz · {course.title}</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginBottom:32, width:"100%", maxWidth:420 }}>
          <div style={{ background:C.card, borderRadius:14, padding:20, textAlign:"center", border:`1px solid ${C.border}` }}>
            <div style={{ fontSize:32, fontWeight:800, color:passed?C.green:C.amber, fontFamily:"'Syne',sans-serif" }}>{score}/{quizQuestions.length}</div>
            <div style={{ fontSize:12, color:C.t2, marginTop:4 }}>Bonnes rép.</div>
          </div>
          <div style={{ background:C.card, borderRadius:14, padding:20, textAlign:"center", border:`1px solid ${C.border}` }}>
            <div style={{ fontSize:32, fontWeight:800, color:C.cyan, fontFamily:"'Syne',sans-serif" }}>{noteOn20}</div>
            <div style={{ fontSize:12, color:C.t2, marginTop:4 }}>Note /20</div>
          </div>
          <div style={{ background:C.card, borderRadius:14, padding:20, textAlign:"center", border:`1px solid ${C.border}` }}>
            <div style={{ fontSize:32, fontWeight:800, color:C.purple, fontFamily:"'Syne',sans-serif" }}>{Math.round(score/quizQuestions.length*100)}%</div>
            <div style={{ fontSize:12, color:C.t2, marginTop:4 }}>Réussite</div>
          </div>
        </div>
        <Btn onClick={onFinish}>Retour au cours</Btn>
      </div>
    );
  }

  return (
    <div style={{ padding:32, maxWidth:680, margin:"0 auto" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <div style={{ fontSize:12, color:C.t2, marginBottom:4 }}>Quiz · {course.title}</div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:16 }}>Question {step+1}/{quizQuestions.length}</div>
        </div>
        <div style={{ display:"flex", gap:6 }}>
          {quizQuestions.map((_,i) => (
            <div key={i} style={{ width:28, height:6, borderRadius:99, background: i<step?course.color:i===step?`${course.color}60`:"rgba(255,255,255,0.08)" }} />
          ))}
        </div>
      </div>

      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:20, padding:32, marginBottom:20 }}>
        <p style={{ fontSize:17, fontWeight:500, lineHeight:1.6, margin:0, marginBottom:28 }}>{q.q}</p>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {q.opts.map((opt,i) => {
            const sel = answers[step]===i;
            return (
              <div key={i} onClick={()=>setAnswers({...answers,[step]:i})}
                style={{ padding:"14px 18px", borderRadius:12, border:`1.5px solid ${sel?course.color:C.border}`, background:sel?`${course.color}12`:C.bg2, cursor:"pointer", fontSize:14, display:"flex", alignItems:"center", gap:12, transition:"all 0.15s", color:sel?C.t1:C.t2, fontWeight:sel?600:400 }}
                onMouseEnter={e=>{ if(!sel) e.currentTarget.style.border=`1.5px solid ${C.border2}`; }}
                onMouseLeave={e=>{ if(!sel) e.currentTarget.style.border=`1.5px solid ${C.border}`; }}>
                <div style={{ width:22, height:22, borderRadius:"50%", border:`1.5px solid ${sel?course.color:C.border2}`, background:sel?course.color:"transparent", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:sel?"#000":C.t3, flexShrink:0 }}>
                  {sel?"✓":String.fromCharCode(65+i)}
                </div>
                {opt}
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ display:"flex", justifyContent:"space-between" }}>
        <Btn variant="ghost" onClick={()=>step>0&&setStep(s=>s-1)}>← Précédent</Btn>
        <Btn onClick={()=>{ if(step<quizQuestions.length-1) setStep(s=>s+1); else setDone(true); }}
          variant={answers[step]!==undefined?"primary":"ghost"}>
          {step<quizQuestions.length-1?"Question suivante →":"Terminer le quiz →"}
        </Btn>
      </div>
    </div>
  );
}

function GradesView() {
  const moy = (grades.reduce((a,g)=>a+g.note*g.coeff,0)/grades.reduce((a,g)=>a+g.coeff,0)).toFixed(2);
  return (
    <div style={{ padding:32 }}>
      <h2 style={{ ...S.heading, fontSize:22, margin:0, marginBottom:24 }}>Notes & Résultats</h2>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:32 }}>
        <StatCard label="Moyenne générale" value={moy} icon="⭐" color={C.green} sub="pondérée par coefficient" />
        <StatCard label="Mention" value="Bien" icon="🏅" color={C.amber} sub="16+ → Très Bien" />
        <StatCard label="Rang estimé" value="Top 15%" icon="🚀" color={C.purple} sub="sur 148 étudiants" />
      </div>
      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, overflow:"hidden" }}>
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", padding:"12px 20px", background:C.bg2, borderBottom:`1px solid ${C.border}` }}>
          {["Cours","Note TD","Quiz","Coeff."].map(h => (
            <div key={h} style={{ fontSize:11, fontFamily:"'Syne',sans-serif", fontWeight:700, color:C.t3, textTransform:"uppercase", letterSpacing:"0.8px" }}>{h}</div>
          ))}
        </div>
        {grades.map((g,i) => {
          const col = g.note>=16?C.green:g.note>=14?C.amber:C.red;
          return (
            <div key={i} style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", padding:"16px 20px", borderBottom:i<grades.length-1?`1px solid ${C.border}`:"none", alignItems:"center" }}>
              <div style={{ fontSize:13, fontWeight:600 }}>{g.course}</div>
              <div style={{ fontSize:16, fontWeight:800, color:col, fontFamily:"'Syne',sans-serif" }}>{g.note}</div>
              <div style={{ fontSize:14, color: g.quizNote?C.cyan:C.t3, fontWeight:600 }}>{g.quizNote??"-"}</div>
              <div style={{ fontSize:13, color:C.t2 }}>×{g.coeff}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ScheduleView() {
  const days = ["Lun 26 Mai","Mar 27 Mai","Mer 28 Mai","Jeu 29 Mai","Ven 30 Mai"];
  const events = [
    { day:0, time:"09:00-11:00", title:"IA & ML — Cours magistral", room:"Salle A1", color:C.cyan },
    { day:0, time:"14:00-16:00", title:"Cybersécurité — TP Pentest", room:"Labo Info 2", color:C.red },
    { day:1, time:"10:00-12:00", title:"Big Data — Cours Spark", room:"Amphi B", color:C.amber },
    { day:2, time:"09:00-11:00", title:"Dev Web & CMS — TP WordPress", room:"Labo Info 1", color:C.green },
    { day:2, time:"14:00-16:00", title:"Quiz IA — Examen en ligne", room:"Salle D3", color:C.purple },
    { day:3, time:"11:00-13:00", title:"Big Data — TP Hadoop", room:"Labo Info 3", color:C.amber },
    { day:4, time:"09:00-12:00", title:"Cybersécurité — Projet CTF", room:"Labo Sécurité", color:C.red },
  ];
  return (
    <div style={{ padding:32 }}>
      <h2 style={{ ...S.heading, fontSize:22, margin:0, marginBottom:24 }}>Planning de la semaine</h2>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:12 }}>
        {days.map((day,di) => (
          <div key={di}>
            <div style={{ fontSize:12, fontFamily:"'Syne',sans-serif", fontWeight:700, color:di===0?C.cyan:C.t2, marginBottom:10, textAlign:"center" }}>{day}</div>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {events.filter(e=>e.day===di).map((ev,ei) => (
                <div key={ei} style={{ background:`${ev.color}12`, border:`1px solid ${ev.color}30`, borderLeft:`3px solid ${ev.color}`, borderRadius:8, padding:"10px 12px" }}>
                  <div style={{ fontSize:10, color:ev.color, fontWeight:700, marginBottom:4 }}>{ev.time}</div>
                  <div style={{ fontSize:11, fontWeight:600, lineHeight:1.4, marginBottom:4 }}>{ev.title}</div>
                  <div style={{ fontSize:10, color:C.t3 }}>{ev.room}</div>
                </div>
              ))}
              {events.filter(e=>e.day===di).length===0 && (
                <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:8, padding:"20px 12px", textAlign:"center", color:C.t3, fontSize:11 }}>Libre</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InstructorDashboard() {
  return (
    <div style={{ padding:32 }}>
      <div style={{ marginBottom:28 }}>
        <h2 style={{ ...S.heading, fontSize:22, margin:0, marginBottom:4 }}>Tableau de bord · Formateur</h2>
        <p style={{ color:C.t2, margin:0, fontSize:14 }}>Prof. Saïd Tkatek · Modules IA & Dev Web</p>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:32 }}>
        <StatCard label="Étudiants actifs" value="200" icon="👥" color={C.amber} sub="tous modules confondus" />
        <StatCard label="Cours publiés" value="2" icon="📚" color={C.cyan} sub="1 en brouillon" />
        <StatCard label="Quiz créés" value="8" icon="✅" color={C.green} sub="6 actifs" />
        <StatCard label="Moy. satisfaction" value="4.8/5" icon="⭐" color={C.purple} sub="basé sur 87 avis" />
      </div>
      <h3 style={{ ...S.heading, fontSize:16, marginBottom:16 }}>Progression des étudiants</h3>
      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, overflow:"hidden", marginBottom:24 }}>
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", padding:"12px 20px", background:C.bg2, borderBottom:`1px solid ${C.border}` }}>
          {["Étudiant","Progression","Moyenne","Statut"].map(h => (
            <div key={h} style={{ fontSize:11, fontFamily:"'Syne',sans-serif", fontWeight:700, color:C.t3, textTransform:"uppercase", letterSpacing:"0.8px" }}>{h}</div>
          ))}
        </div>
        {students.map((s,i) => (
          <div key={i} style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", padding:"14px 20px", borderBottom:i<students.length-1?`1px solid ${C.border}`:"none", alignItems:"center" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <Avatar initials={s.avatar} size={30} color={s.avg>=16?C.green:s.avg>=14?C.amber:C.red} />
              <div>
                <div style={{ fontSize:13, fontWeight:600 }}>{s.name}</div>
                <div style={{ fontSize:11, color:C.t3 }}>{s.email}</div>
              </div>
            </div>
            <div>
              <ProgressBar value={s.progress} color={s.avg>=16?C.green:C.amber} height={5} />
              <div style={{ fontSize:11, color:C.t2, marginTop:4 }}>{s.progress}%</div>
            </div>
            <div style={{ fontSize:15, fontWeight:800, color:s.avg>=16?C.green:s.avg>=14?C.amber:C.red, fontFamily:"'Syne',sans-serif" }}>{s.avg}</div>
            <Badge color={s.avg>=16?C.green:s.avg>=14?C.amber:C.red} bg={s.avg>=16?C.greenDim:s.avg>=14?C.amberDim:C.redDim}>
              {s.avg>=16?"Excellent":s.avg>=14?"Bien":"À suivre"}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
}

function AddCourseView() {
  const [form, setForm] = useState({ title:"", category:"IA", level:"Débutant", desc:"", duration:"", modules:8 });
  const [saved, setSaved] = useState(false);
  const up = (k,v) => setForm(f=>({...f,[k]:v}));
  const inp = (label, key, type="text", opts) => (
    <div style={{ marginBottom:18 }}>
      <label style={{ fontSize:12, color:C.t2, display:"block", marginBottom:6, fontWeight:500, fontFamily:"'Syne',sans-serif" }}>{label}</label>
      {opts ? (
        <select value={form[key]} onChange={e=>up(key,e.target.value)} style={{ width:"100%", background:C.bg2, border:`1px solid ${C.border2}`, borderRadius:10, padding:"10px 14px", color:C.t1, fontSize:13, boxSizing:"border-box", fontFamily:"'DM Sans',sans-serif" }}>
          {opts.map(o=><option key={o} style={{background:C.bg2}}>{o}</option>)}
        </select>
      ) : type==="textarea" ? (
        <textarea value={form[key]} onChange={e=>up(key,e.target.value)} rows={4} style={{ width:"100%", background:C.bg2, border:`1px solid ${C.border2}`, borderRadius:10, padding:"10px 14px", color:C.t1, fontSize:13, boxSizing:"border-box", resize:"vertical", fontFamily:"'DM Sans',sans-serif" }} />
      ) : (
        <input type={type} value={form[key]} onChange={e=>up(key,e.target.value)} style={{ width:"100%", background:C.bg2, border:`1px solid ${C.border2}`, borderRadius:10, padding:"10px 14px", color:C.t1, fontSize:13, boxSizing:"border-box", fontFamily:"'DM Sans',sans-serif" }} />
      )}
    </div>
  );
  return (
    <div style={{ padding:32, maxWidth:640 }}>
      <h2 style={{ ...S.heading, fontSize:22, margin:0, marginBottom:24 }}>Créer un nouveau cours</h2>
      {saved && <div style={{ background:C.greenDim, border:`1px solid ${C.green}30`, borderRadius:12, padding:"12px 18px", marginBottom:20, color:C.green, fontSize:13, fontWeight:600 }}>✅ Cours créé avec succès !</div>}
      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, padding:28 }}>
        {inp("Titre du cours","title")}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <div>{inp("Catégorie","category","text",["IA","Big Data","Sécurité","Web","Cloud","Blockchain"])}</div>
          <div>{inp("Niveau","level","text",["Débutant","Intermédiaire","Avancé"])}</div>
        </div>
        {inp("Description","desc","textarea")}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <div>{inp("Durée totale (ex: 30h)","duration")}</div>
          <div>{inp("Nombre de modules","modules","number")}</div>
        </div>
        <div style={{ marginBottom:18 }}>
          <label style={{ fontSize:12, color:C.t2, display:"block", marginBottom:6, fontWeight:500, fontFamily:"'Syne',sans-serif" }}>Supports de cours (PDF / vidéos)</label>
          <div style={{ border:`2px dashed ${C.border2}`, borderRadius:12, padding:"28px 20px", textAlign:"center", color:C.t3, cursor:"pointer" }}>
            <div style={{ fontSize:28, marginBottom:8 }}>📁</div>
            <div style={{ fontSize:13 }}>Glissez vos fichiers ici ou cliquez pour parcourir</div>
            <div style={{ fontSize:11, marginTop:4 }}>PDF, MP4, DOCX — max 500 MB</div>
          </div>
        </div>
        <Btn onClick={()=>{setSaved(true);setForm({title:"",category:"IA",level:"Débutant",desc:"",duration:"",modules:8});}}>
          Publier le cours →
        </Btn>
      </div>
    </div>
  );
}

function AdminView() {
  return (
    <div style={{ padding:32 }}>
      <div style={{ marginBottom:28 }}>
        <h2 style={{ ...S.heading, fontSize:22, margin:0, marginBottom:4 }}>Vue d'ensemble · Administration</h2>
        <p style={{ color:C.t2, margin:0, fontSize:14 }}>EduPlatform LUS IABDCyS · Année 2025-2026</p>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:32 }}>
        <StatCard label="Étudiants inscrits" value="247" icon="🎓" color={C.cyan} sub="+23 ce mois" />
        <StatCard label="Cours disponibles" value="6" icon="📚" color={C.amber} sub="2 modules" />
        <StatCard label="Formateurs" value="6" icon="👨‍🏫" color={C.green} sub="tous actifs" />
        <StatCard label="Quiz complétés" value="1,284" icon="✅" color={C.purple} sub="avg. 82% réussite" />
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"3fr 2fr", gap:20 }}>
        <div>
          <h3 style={{ ...S.heading, fontSize:16, marginBottom:14 }}>Popularité des cours</h3>
          <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, overflow:"hidden" }}>
            {courses.map((c,i) => (
              <div key={i} style={{ padding:"14px 20px", borderBottom:i<courses.length-1?`1px solid ${C.border}`:"none" }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                  <span style={{ fontSize:13, fontWeight:600 }}>{c.icon} {c.title}</span>
                  <span style={{ fontSize:12, color:c.color, fontWeight:700 }}>{c.enrolled} inscrits</span>
                </div>
                <ProgressBar value={(c.enrolled/200)*100} color={c.color} height={5} />
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 style={{ ...S.heading, fontSize:16, marginBottom:14 }}>Distribution des notes</h3>
          <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, padding:20 }}>
            {[["18-20","Excellent",C.green,22],["16-18","Très Bien",C.cyan,35],["14-16","Bien",C.amber,28],["12-14","Passable",C.purple,11],["<12","Insuffisant",C.red,4]].map(([range,label,col,pct])=>(
              <div key={range} style={{ marginBottom:14 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                  <span style={{ fontSize:12 }}><span style={{ color:col, fontWeight:700 }}>{range}</span> — {label}</span>
                  <span style={{ fontSize:12, color:C.t2 }}>{pct}%</span>
                </div>
                <ProgressBar value={pct} color={col} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [role, setRole] = useState(null);
  const [view, setView] = useState("dashboard");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [quizCourse, setQuizCourse] = useState(null);

  const handleLogin = (r) => { setRole(r); setView("dashboard"); };
  const handleLogout = () => { setRole(null); setView("dashboard"); setSelectedCourse(null); setQuizCourse(null); };

  if(!role) return (
    <>
      <style>{FONTS}</style>
      <LoginPage onLogin={handleLogin} />
    </>
  );

  const renderContent = () => {
    if(quizCourse) return <QuizView course={quizCourse} onFinish={()=>{setQuizCourse(null);}} />;
    if(selectedCourse && view==="courses") return <CourseDetail course={selectedCourse} onBack={()=>setSelectedCourse(null)} onStartQuiz={()=>setQuizCourse(selectedCourse)} />;

    if(role==="student") {
      if(view==="dashboard") return <StudentDashboard />;
      if(view==="courses") return <CoursesView onSelectCourse={(c)=>{setSelectedCourse(c);}} />;
      if(view==="grades") return <GradesView />;
      if(view==="schedule") return <ScheduleView />;
    }
    if(role==="instructor") {
      if(view==="dashboard") return <InstructorDashboard />;
      if(view==="my-courses") return <CoursesView onSelectCourse={(c)=>{setSelectedCourse(c);}} />;
      if(view==="students") return (
        <div style={{padding:32}}>
          <h2 style={{...S.heading,fontSize:22,margin:0,marginBottom:24}}>Gestion des étudiants</h2>
          <InstructorDashboard />
        </div>
      );
      if(view==="add-course") return <AddCourseView />;
    }
    if(role==="admin") {
      if(view==="dashboard") return <AdminView />;
      if(view==="users") return (
        <div style={{padding:32}}>
          <h2 style={{...S.heading,fontSize:22,margin:0,marginBottom:24}}>Gestion des utilisateurs</h2>
          <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:16,overflow:"hidden"}}>
            <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",padding:"12px 20px",background:C.bg2,borderBottom:`1px solid ${C.border}`}}>
              {["Utilisateur","Rôle","Cours","Statut"].map(h=><div key={h} style={{fontSize:11,fontFamily:"'Syne',sans-serif",fontWeight:700,color:C.t3,textTransform:"uppercase",letterSpacing:"0.8px"}}>{h}</div>)}
            </div>
            {students.map((s,i)=>(
              <div key={i} style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",padding:"14px 20px",borderBottom:i<students.length-1?`1px solid ${C.border}`:"none",alignItems:"center"}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <Avatar initials={s.avatar} size={30} color={C.cyan}/>
                  <div><div style={{fontSize:13,fontWeight:600}}>{s.name}</div><div style={{fontSize:11,color:C.t3}}>{s.email}</div></div>
                </div>
                <Badge color={C.cyan} bg={C.cyanDim}>Étudiant</Badge>
                <span style={{fontSize:13,color:C.t2}}>{s.courses.length} cours</span>
                <Badge color={C.green} bg={C.greenDim}>Actif</Badge>
              </div>
            ))}
          </div>
        </div>
      );
      if(view==="all-courses") return <CoursesView onSelectCourse={(c)=>{setSelectedCourse(c);}} />;
      if(view==="analytics") return <AdminView />;
    }
    return null;
  };

  return (
    <>
      <style>{FONTS}</style>
      <div style={{ ...S.app, display:"flex", height:"100vh", overflow:"hidden" }}>
        <Sidebar view={view} setView={(v)=>{setView(v);setSelectedCourse(null);setQuizCourse(null);}} role={role} onLogout={handleLogout} />
        <main style={{ flex:1, overflowY:"auto", background:C.bg0 }}>
          {renderContent()}
        </main>
      </div>
    </>
  );
}