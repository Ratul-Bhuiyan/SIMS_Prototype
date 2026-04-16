import { useState } from "react";
import { Home, Briefcase, MessageSquare, Bell, TrendingUp, DollarSign, Star, CheckCircle, Eye, Send, Plus, Search, LogOut, FileText, Shield, BarChart2, Users, Clock, X, ChevronRight, Rocket, Upload, AlertCircle, Award, Download } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const STARTUPS = [
  { id: 1, name: "HealthTech Solutions", category: "Health", raised: 80000, required: 200000, stage: "Seed", status: "approved", equity: "10%", founder: "Alice Chen", vision: "Revolutionizing rural healthcare access through AI-driven diagnostics", description: "We build AI-powered diagnostic tools that enable rural clinics to provide specialist-level care without physical specialists.", verified: true, interested: 3, date: "2026-01-15" },
  { id: 2, name: "FinFlow", category: "FinTech", raised: 150000, required: 300000, stage: "Series A", status: "approved", equity: "15%", founder: "Bob Tan", vision: "Simplifying SME financial management across Southeast Asia", description: "FinFlow provides SMEs with an all-in-one financial management platform covering invoicing, payroll, and analytics.", verified: true, interested: 7, date: "2026-01-20" },
  { id: 3, name: "EduConnect", category: "EdTech", raised: 20000, required: 150000, stage: "Seed", status: "approved", equity: "12%", founder: "Sara Malik", vision: "Connecting underprivileged students with quality tutors", description: "A marketplace connecting verified tutors with students in underserved communities, with subsidized access.", verified: false, interested: 2, date: "2026-02-01" },
  { id: 4, name: "GreenLogix", category: "CleanTech", raised: 0, required: 500000, stage: "Pre-Seed", status: "pending", equity: "20%", founder: "Max Patel", vision: "Carbon-neutral last-mile delivery network", description: "We're building electric vehicle-powered delivery hubs in urban centers to reduce last-mile delivery emissions by 90%.", verified: false, interested: 0, date: "2026-02-10" },
  { id: 5, name: "CropSmart", category: "AgriTech", raised: 40000, required: 100000, stage: "Seed", status: "pending", equity: "8%", founder: "Priya Singh", vision: "IoT-powered precision farming for smallholder farmers", description: "Smart sensors and AI analytics help farmers optimize water usage, predict disease, and improve yield by up to 40%.", verified: true, interested: 0, date: "2026-02-12" },
];

const FUNDING_DATA = [{ month: "Oct", amount: 15 }, { month: "Nov", amount: 32 }, { month: "Dec", amount: 45 }, { month: "Jan", amount: 62 }, { month: "Feb", amount: 80 }];
const ACTIVITY_DATA = [{ month: "Sep", startups: 4, investors: 8 }, { month: "Oct", startups: 7, investors: 14 }, { month: "Nov", startups: 12, investors: 20 }, { month: "Dec", startups: 9, investors: 18 }, { month: "Jan", startups: 15, investors: 25 }, { month: "Feb", startups: 11, investors: 22 }];
const INVEST_DATA = [{ name: "Health", value: 35 }, { name: "FinTech", value: 28 }, { name: "EdTech", value: 18 }, { name: "CleanTech", value: 12 }, { name: "AgriTech", value: 7 }];

const Badge = ({ label, color = "blue" }) => {
  const colors = { blue: "bg-blue-100 text-blue-700", green: "bg-emerald-100 text-emerald-700", amber: "bg-amber-100 text-amber-700", red: "bg-red-100 text-red-700", purple: "bg-purple-100 text-purple-700", gray: "bg-slate-100 text-slate-600" };
  return <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${colors[color]}`}>{label}</span>;
};

const ProgressBar = ({ value, max }) => {
  const pct = Math.round((value / max) * 100);
  return (
    <div>
      <div className="flex justify-between text-xs text-slate-500 mb-1">
        <span>${value.toLocaleString()} raised</span>
        <span>{pct}% of ${max.toLocaleString()}</span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all bg-blue-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, sub, color = "#2563eb" }) => (
  <div className="bg-blue-50 rounded-xl p-4 border border-slate-100 shadow-sm">
    <div className="flex items-center justify-between mb-3">
      <span className="text-sm text-slate-500">{label}</span>
      <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: color + "20" }}>
        <Icon size={18} style={{ color }} />
      </div>
    </div>
    <p className="text-2xl font-semibold text-slate-800">{value}</p>
    {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
  </div>
);

const AvatarIcon = ({ name, size = 36 }) => {
  const initials = name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
  const colors = ["#2563eb", "#7c3aed", "#059669", "#d97706", "#dc2626"];
  const color = colors[name.charCodeAt(0) % colors.length];
  return (
    <div className="flex items-center justify-center rounded-full font-semibold text-white flex-shrink-0"
      style={{ width: size, height: size, background: color, fontSize: size * 0.38 }}>{initials}</div>
  );
};

const Sidebar = ({ items, active, onSelect, user, onLogout }) => (
  <div className="w-56 bg-slate-900 flex flex-col h-full flex-shrink-0">
    <div className="p-4 border-b border-slate-700">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center"><Rocket size={16} className="text-white" /></div>
        <span className="text-white font-semibold text-lg">SIMS</span>
      </div>
    </div>
    <div className="flex-1 p-3 space-y-1 overflow-y-auto">
      {items.map(item => (
        <button key={item.id} onClick={() => onSelect(item.id)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${active === item.id ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}>
          <item.icon size={16} /><span>{item.label}</span>
          {item.badge ? <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{item.badge}</span> : null}
        </button>
      ))}
    </div>
    <div className="p-3 border-t border-slate-700">
      <div className="flex items-center gap-2 px-2 mb-2">
        <AvatarIcon name={user.name} size={30} />
        <div className="min-w-0">
          <p className="text-white text-xs font-medium truncate">{user.name}</p>
          <p className="text-slate-400 text-xs truncate capitalize">{user.role}</p>
        </div>
      </div>
      <button onClick={onLogout} className="w-full flex items-center gap-2 px-3 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg text-xs transition-all">
        <LogOut size={14} /><span>Sign out</span>
      </button>
    </div>
  </div>
);

const TopBar = ({ title }) => (
  <div className="h-14 bg-blue-50 border-b border-slate-100 flex items-center justify-between px-6 flex-shrink-0">
    <h1 className="text-slate-800 font-semibold">{title}</h1>
    <div className="flex items-center gap-3">
      <button className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg"><Bell size={18} /><span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" /></button>
      <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg"><Search size={18} /></button>
    </div>
  </div>
);

const ChatUI = ({ messages, setMessages }) => {
  const [input, setInput] = useState("");
  const send = () => { if (!input.trim()) return; setMessages(m => [...m, { from: "Me", text: input, time: "Now", mine: true }]); setInput(""); };
  return (
    <div className="max-w-2xl flex flex-col" style={{ height: "calc(100vh - 145px)" }}>
      <div className="flex-1 overflow-y-auto space-y-3 mb-4 bg-blue-50 rounded-2xl border border-slate-100 p-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.mine ? "justify-end" : "justify-start"}`}>
            {!msg.mine && <AvatarIcon name={msg.from} size={28} />}
            <div className={`mx-2 max-w-xs rounded-2xl px-4 py-2.5 ${msg.mine ? "bg-blue-600 text-white" : "bg-slate-50 border border-slate-100 text-slate-700"}`}>
              {!msg.mine && <p className="text-xs font-medium mb-1 text-slate-500">{msg.from}</p>}
              <p className="text-sm">{msg.text}</p>
              <p className={`text-xs mt-1 ${msg.mine ? "text-blue-200" : "text-slate-400"}`}>{msg.time}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 bg-blue-50 rounded-xl border border-slate-200 p-2 shadow-sm">
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Type a message..." className="flex-1 text-sm px-2 outline-none text-slate-700" />
        <button className="p-1.5 text-slate-400 hover:text-slate-600"><Upload size={15} /></button>
        <button onClick={send} className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700"><Send size={14} className="text-white" /></button>
      </div>
    </div>
  );
};

// ─── Landing ──────────────────────────────────────────────────────────────────
const LandingPage = ({ onNav }) => (
  <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)" }}>
    <nav className="flex items-center justify-between px-8 py-5">
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center"><Rocket size={18} className="text-white" /></div>
        <span className="text-white text-xl font-bold">SIMS</span>
      </div>
      <div className="flex gap-3">
        <button onClick={() => onNav("login")} className="px-4 py-2 text-slate-300 hover:text-white text-sm">Sign In</button>
        <button onClick={() => onNav("register")} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-500">Get Started</button>
      </div>
    </nav>
    <div className="text-center pt-16 pb-12 px-4">
      <div className="inline-flex items-center gap-2 text-blue-300 text-xs px-4 py-1.5 rounded-full mb-6 border border-blue-700/40 bg-blue-900/30">
        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
        Capstone Project · SE231 · Daffodil International University · Spring 2026
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
        Connect Startups with<br /><span className="text-blue-400">the Right Investors</span>
      </h1>
      <p className="text-slate-400 text-lg max-w-xl mx-auto mb-10">A secure, structured web platform where innovative startups meet verified investors — built for transparency and trust.</p>
      <div className="flex gap-4 justify-center flex-wrap">
        <button onClick={() => onNav("register")} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-500 flex items-center gap-2">
          Start Your Journey <ChevronRight size={16} />
        </button>
        <button onClick={() => onNav("login")} className="px-6 py-3 text-white rounded-xl font-medium border border-white/10 hover:bg-white/10">Sign In</button>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto px-6 pb-16">
      {[
        { icon: Rocket, title: "For Startups", desc: "Submit your idea, set funding goals, upload pitch decks, and connect with verified investors.", color: "#3b82f6", nav: "demo-startup" },
        { icon: DollarSign, title: "For Investors", desc: "Discover approved startups, filter by sector and stage, track investments, and manage your portfolio.", color: "#7c3aed", nav: "demo-investor" },
        { icon: Shield, title: "For Admins", desc: "Review startup submissions, manage users, issue warnings, and monitor platform analytics.", color: "#059669", nav: "demo-admin" },
      ].map(({ icon: Icon, title, desc, color, nav }) => (
        <div key={title} onClick={() => onNav(nav)} className="rounded-2xl p-6 text-center cursor-pointer group transition-all hover:bg-white/10 bg-white/5 border border-white/10">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: color + "25" }}><Icon size={22} style={{ color }} /></div>
          <h3 className="text-white font-semibold mb-2">{title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-4">{desc}</p>
          <span className="text-xs font-medium flex items-center justify-center gap-1" style={{ color }}>Open Demo <ChevronRight size={12} /></span>
        </div>
      ))}
    </div>
  </div>
);

// ─── Login ────────────────────────────────────────────────────────────────────
const LoginPage = ({ onLogin, onNav }) => {
  const [email, setEmail] = useState(""); const [pass, setPass] = useState("");
  const demos = [
    { label: "Startup", name: "MD Maruf", role: "startup" },
    { label: "Investor", name: "Alex Reeves", role: "investor" },
    { label: "Admin", name: "Admin Selim", role: "admin" },
  ];
  return (
    <div className="min-h-screen bg-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4"><Rocket size={22} className="text-white" /></div>
          <h2 className="text-2xl font-bold text-slate-800">Welcome back</h2>
          <p className="text-slate-500 text-sm mt-1">Sign in to your SIMS account</p>
        </div>
        <div className="bg-blue-50 rounded-2xl shadow-sm border border-slate-100 p-6 mb-4">
          <div className="space-y-4 mb-5">
            <div><label className="block text-sm font-medium text-slate-700 mb-1">Email address</label>
              <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="you@example.com" className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 text-slate-800" /></div>
            <div><label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input value={pass} onChange={e => setPass(e.target.value)} type="password" placeholder="••••••••" className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 text-slate-800" /></div>
          </div>
          <button onClick={() => onLogin({ name: "MD Maruf", role: "startup", email: email || "user@sims.com" })}
            className="w-full bg-blue-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-blue-700 mb-4">Sign In</button>
          <p className="text-center text-sm text-slate-500">No account? <button onClick={() => onNav("register")} className="text-blue-600 font-medium hover:underline">Register</button></p>
        </div>
        <div className="bg-blue-50 rounded-2xl shadow-sm border border-slate-100 p-4">
          <p className="text-xs text-slate-400 text-center mb-3 font-medium uppercase tracking-wide">Quick Demo Login</p>
          <div className="space-y-2">
            {demos.map(d => (
              <button key={d.role} onClick={() => onLogin(d)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm hover:bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-2">
                  <AvatarIcon name={d.name} size={28} />
                  <div className="text-left"><p className="text-slate-700 font-medium text-xs">{d.name}</p><p className="text-slate-400 text-xs capitalize">{d.role}</p></div>
                </div>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Register ─────────────────────────────────────────────────────────────────
const RegisterPage = ({ onLogin, onNav }) => {
  const [step, setStep] = useState(1); const [role, setRole] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "", agreed: false });
  return (
    <div className="min-h-screen bg-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-800">Create your account</h2>
          <p className="text-slate-500 text-sm mt-1">Join SIMS — Step {step} of 2</p>
          <div className="flex items-center justify-center gap-2 mt-4">
            {[1, 2].map(s => <div key={s} className={`h-1.5 w-16 rounded-full transition-all ${s <= step ? "bg-blue-600" : "bg-slate-200"}`} />)}
          </div>
        </div>
        {step === 1 && (
          <div>
            <p className="text-center text-sm text-slate-600 mb-5">Choose your role</p>
            <div className="grid grid-cols-2 gap-4 mb-5">
              {[{ id: "startup", icon: Rocket, title: "Startup", desc: "Submit ideas & find investors", color: "#2563eb" },
                { id: "investor", icon: DollarSign, title: "Investor", desc: "Discover & fund startups", color: "#7c3aed" }].map(r => (
                <div key={r.id} onClick={() => setRole(r.id)}
                  className={`rounded-2xl p-6 border-2 cursor-pointer text-center transition-all ${r.id === 'startup' ? 'bg-blue-100' : 'bg-purple-100'} ${role === r.id ? "border-blue-500 shadow-md" : "border-slate-100 hover:border-slate-200"}`}>
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3" style={{ background: r.color + "15" }}><r.icon size={22} style={{ color: r.color }} /></div>
                  <h3 className="font-semibold text-slate-800 mb-1">{r.title}</h3>
                  <p className="text-xs text-slate-500">{r.desc}</p>
                  {role === r.id && <CheckCircle size={16} className="text-blue-500 mx-auto mt-2" />}
                </div>
              ))}
            </div>
            <button onClick={() => role && setStep(2)} disabled={!role}
              className={`w-full py-3 rounded-xl font-medium text-sm ${role ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-slate-100 text-slate-400 cursor-not-allowed"}`}>
              Continue as {role ? role.charAt(0).toUpperCase() + role.slice(1) : "..."}
            </button>
            <p className="text-center text-sm text-slate-500 mt-4">Already have an account? <button onClick={() => onNav("login")} className="text-blue-600 font-medium hover:underline">Sign in</button></p>
          </div>
        )}
        {step === 2 && (
          <div className="bg-blue-50 rounded-2xl shadow-sm border border-slate-100 p-6">
            <div className="flex items-center gap-2 mb-5">
              <button onClick={() => setStep(1)} className="text-slate-400 hover:text-slate-600"><X size={16} /></button>
              <Badge label={role === "startup" ? "Startup Account" : "Investor Account"} color="blue" />
            </div>
            <div className="space-y-4 mb-5">
              {[{ k: "name", l: "Full Name", p: "Your full name", t: "text" }, { k: "email", l: "Email Address", p: "you@example.com", t: "email" }, { k: "password", l: "Password", p: "Min. 8 characters", t: "password" }].map(f => (
                <div key={f.k}><label className="block text-sm font-medium text-slate-700 mb-1">{f.l}</label>
                  <input type={f.t} placeholder={f.p} value={form[f.k]} onChange={e => setForm({ ...form, [f.k]: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400 text-slate-800" /></div>
              ))}
              <label className="flex items-start gap-2 cursor-pointer">
                <input type="checkbox" checked={form.agreed} onChange={e => setForm({ ...form, agreed: e.target.checked })} className="mt-0.5 accent-blue-600" />
                <span className="text-xs text-slate-500">I agree to the Terms &amp; Conditions and Privacy Policy of SIMS</span>
              </label>
            </div>
            <button onClick={() => onLogin({ name: form.name || "New User", role, email: form.email })} disabled={!form.agreed}
              className={`w-full py-2.5 rounded-xl font-medium text-sm ${form.agreed ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-slate-100 text-slate-400 cursor-not-allowed"}`}>
              Create Account
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Startup Dashboard ────────────────────────────────────────────────────────
const StartupDashboard = ({ user, onLogout }) => {
  const [active, setActive] = useState("overview");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ title: "", category: "", funding: "", equity: "", description: "" });
  const [msgs, setMsgs] = useState([
    { from: "Alex Reeves", text: "Hi! I reviewed your pitch deck and I'm very interested. Can we schedule a call?", time: "10:30 AM", mine: false },
    { from: "Me", text: "Thank you! I'd love to set up a call. Are you free this Friday?", time: "10:45 AM", mine: true },
  ]);
  const nav = [
    { id: "overview", icon: Home, label: "Overview" },
    { id: "myidea", icon: Briefcase, label: "My Business Idea" },
    { id: "submit", icon: Plus, label: "Submit Idea" },
    { id: "investors", icon: Users, label: "Investor Interest", badge: 3 },
    { id: "messages", icon: MessageSquare, label: "Messages", badge: 1 },
    { id: "documents", icon: FileText, label: "Documents" },
  ];
  const s = STARTUPS[0];
  const titles = { overview: "Dashboard Overview", myidea: "My Business Idea", submit: "Submit Business Idea", investors: "Investor Interest", messages: "Messages", documents: "Documents" };

  return (
    <div className="flex h-screen bg-blue-100 overflow-hidden">
      <Sidebar items={nav} active={active} onSelect={setActive} user={user} onLogout={onLogout} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar title={titles[active]} />
        <div className="flex-1 overflow-y-auto p-6">

          {active === "overview" && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard icon={TrendingUp} label="Funding Raised" value="$80K" sub="of $200K goal" color="#2563eb" />
                <StatCard icon={Users} label="Investors Interested" value="3" sub="+1 this week" color="#7c3aed" />
                <StatCard icon={MessageSquare} label="Unread Messages" value="1" sub="From Alex Reeves" color="#d97706" />
                <StatCard icon={Award} label="Profile Status" value="Approved" sub="Verified Badge Active" color="#059669" />
              </div>
              <div className="bg-blue-50 rounded-2xl p-5 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-3">Funding Progress — HealthTech Solutions</h3>
                <ProgressBar value={s.raised} max={s.required} />
                <ResponsiveContainer width="100%" height={110} className="mt-4">
                  <LineChart data={FUNDING_DATA}><CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="month" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} /><Tooltip formatter={v => [`$${v}K`, "Raised"]} /><Line type="monotone" dataKey="amount" stroke="#2563eb" strokeWidth={2} dot={false} /></LineChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-blue-50 rounded-2xl p-5 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-3">Recent Activity</h3>
                {[
                  { icon: Eye, text: "Alex Reeves viewed your startup profile", time: "2 hours ago", c: "#2563eb" },
                  { icon: MessageSquare, text: "New message from Alex Reeves", time: "3 hours ago", c: "#7c3aed" },
                  { icon: CheckCircle, text: "Your startup has been approved by Admin", time: "2 days ago", c: "#059669" },
                  { icon: Upload, text: "Pitch deck uploaded successfully", time: "5 days ago", c: "#d97706" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 py-3 border-b border-slate-50 last:border-0">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: item.c + "18" }}><item.icon size={14} style={{ color: item.c }} /></div>
                    <div><p className="text-sm text-slate-700">{item.text}</p><p className="text-xs text-slate-400 mt-0.5">{item.time}</p></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === "myidea" && (
            <div className="max-w-2xl space-y-4">
              <div className="bg-blue-50 rounded-2xl p-6 border border-slate-100 shadow-sm">
                <div className="flex items-start justify-between mb-4">
                  <div><h2 className="text-lg font-semibold text-slate-800">{s.name}</h2>
                    <div className="flex items-center gap-2 mt-1"><Badge label={s.category} color="blue" /><Badge label={s.stage} color="purple" /><Badge label="Approved" color="green" /></div></div>
                  <CheckCircle size={20} className="text-emerald-500" />
                </div>
                <p className="text-sm text-slate-600 mb-4">{s.description}</p>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-slate-50 rounded-xl p-3"><p className="text-xs text-slate-400">Required Funding</p><p className="text-lg font-semibold text-slate-800">${s.required.toLocaleString()}</p></div>
                  <div className="bg-slate-50 rounded-xl p-3"><p className="text-xs text-slate-400">Equity Offered</p><p className="text-lg font-semibold text-slate-800">{s.equity}</p></div>
                </div>
                <ProgressBar value={s.raised} max={s.required} />
              </div>
              <div className="bg-blue-50 rounded-2xl p-5 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-3">Uploaded Documents</h3>
                {["Pitch Deck — HealthTech_Pitch_v2.pdf", "Business Proposal — SIMS_Proposal_Final.pdf", "Financial Projections — Projections_2026.xlsx"].map((doc, i) => (
                  <div key={i} className="flex items-center justify-between py-2.5 border-b border-slate-50 last:border-0">
                    <div className="flex items-center gap-2"><FileText size={14} className="text-blue-500" /><span className="text-sm text-slate-700">{doc}</span></div>
                    <button className="text-xs text-blue-500 hover:underline">View</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === "submit" && (
            <div className="max-w-2xl">
              {submitted ? (
                <div className="bg-blue-50 rounded-2xl p-10 border border-slate-100 shadow-sm text-center">
                  <CheckCircle size={48} className="text-emerald-500 mx-auto mb-4" />
                  <h2 className="text-xl font-semibold text-slate-800 mb-2">Idea Submitted!</h2>
                  <p className="text-slate-500 text-sm mb-6">Your business idea is under Admin review. You'll be notified once approved.</p>
                  <button onClick={() => { setSubmitted(false); setForm({ title: "", category: "", funding: "", equity: "", description: "" }); }}
                    className="px-5 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">Submit Another</button>
                </div>
              ) : (
                <div className="bg-blue-50 rounded-2xl p-6 border border-slate-100 shadow-sm">
                  <h2 className="text-base font-semibold text-slate-800 mb-5">Submit Your Business Idea</h2>
                  <div className="space-y-4">
                    {[{ k: "title", l: "Business Name", p: "e.g. HealthTech Solutions", t: "text" }, { k: "funding", l: "Required Funding ($)", p: "e.g. 200000", t: "number" }, { k: "equity", l: "Equity Offered (%)", p: "e.g. 10", t: "number" }].map(f => (
                      <div key={f.k}><label className="block text-sm font-medium text-slate-700 mb-1">{f.l}</label>
                        <input type={f.t} placeholder={f.p} value={form[f.k]} onChange={e => setForm({ ...form, [f.k]: e.target.value })} className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400 text-slate-800" /></div>
                    ))}
                    <div><label className="block text-sm font-medium text-slate-700 mb-1">Business Category</label>
                      <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400 text-slate-700 bg-white">
                        <option value="">Select category</option>
                        {["Health", "FinTech", "EdTech", "CleanTech", "AgriTech", "Retail", "Logistics"].map(c => <option key={c}>{c}</option>)}
                      </select></div>
                    <div><label className="block text-sm font-medium text-slate-700 mb-1">Business Description</label>
                      <textarea rows={4} placeholder="Describe your business idea, the problem you're solving, and your proposed solution..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400 resize-none text-slate-800" /></div>
                    <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center bg-blue-50">
                      <Upload size={24} className="text-slate-400 mx-auto mb-2" />
                      <p className="text-sm text-slate-600 font-medium">Upload Pitch Deck</p>
                      <p className="text-xs text-slate-400 mt-1">PDF or PPTX, up to 20MB</p>
                      <button className="mt-3 px-4 py-1.5 bg-blue-600 text-white rounded-lg text-xs hover:bg-blue-700">Browse Files</button>
                    </div>
                    <button onClick={() => setSubmitted(true)} className="w-full bg-blue-600 text-white rounded-xl py-3 font-medium text-sm hover:bg-blue-700">Submit for Review</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {active === "investors" && (
            <div className="max-w-2xl space-y-4">
              <p className="text-sm text-slate-500 mb-2">3 investors have shown interest in your startup</p>
              {[
                { name: "Alex Reeves", type: "Angel Investor", amount: "$50,000", equity: "5%", msg: "Very interested in your vision for rural healthcare.", time: "2h ago", st: "new" },
                { name: "Sarah Kim", type: "VC Fund — TechVentures", amount: "$100,000", equity: "8%", msg: "We'd like to lead your seed round.", time: "1d ago", st: "responded" },
                { name: "David Chen", type: "Impact Investor", amount: "$30,000", equity: "3%", msg: "Love the social impact angle here.", time: "3d ago", st: "pending" },
              ].map((inv, i) => (
                <div key={i} className="bg-blue-50 rounded-2xl p-5 border border-slate-100 shadow-sm">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3"><AvatarIcon name={inv.name} size={40} />
                      <div><p className="font-semibold text-slate-800 text-sm">{inv.name}</p><p className="text-xs text-slate-500">{inv.type}</p></div>
                    </div>
                    {inv.st === "new" && <Badge label="New" color="blue" />}
                    {inv.st === "responded" && <Badge label="Responded" color="green" />}
                    {inv.st === "pending" && <Badge label="Awaiting Reply" color="amber" />}
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3 mb-3"><p className="text-xs text-slate-500 italic">"{inv.msg}"</p></div>
                  <div className="flex items-center gap-4 text-xs text-slate-600 mb-3">
                    <span className="font-medium text-emerald-600">{inv.amount}</span><span>for {inv.equity} equity</span><span className="text-slate-400">{inv.time}</span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setActive("messages")} className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700">Reply</button>
                    <button className="flex-1 py-2 bg-purple-600 text-white rounded-lg text-xs font-medium hover:bg-purple-700">Schedule Meeting</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {active === "messages" && <ChatUI messages={msgs} setMessages={setMsgs} />}

          {active === "documents" && (
            <div className="max-w-2xl space-y-4">
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center bg-blue-50">
                <Upload size={32} className="text-slate-400 mx-auto mb-3" />
                <p className="font-medium text-slate-700 mb-1">Upload Documents</p>
                <p className="text-sm text-slate-400 mb-4">Pitch decks, proposals, ID documents — max 20MB each</p>
                <button className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">Choose Files</button>
              </div>
              <div className="bg-blue-50 rounded-2xl p-5 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-3">Uploaded Files</h3>
                {[
                  { name: "HealthTech_Pitch_v2.pdf", size: "3.2 MB", date: "Feb 15, 2026", type: "Pitch Deck" },
                  { name: "SIMS_Proposal_Final.pdf", size: "1.8 MB", date: "Feb 10, 2026", type: "Proposal" },
                  { name: "NationalID_Scan.pdf", size: "0.5 MB", date: "Feb 5, 2026", type: "ID Document" },
                ].map((f, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center"><FileText size={16} className="text-blue-600" /></div>
                      <div><p className="text-sm font-medium text-slate-700">{f.name}</p><p className="text-xs text-slate-400">{f.type} · {f.size} · {f.date}</p></div>
                    </div>
                    <button className="p-1.5 text-slate-400 hover:text-slate-600"><Download size={14} /></button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Investor Dashboard ───────────────────────────────────────────────────────
const InvestorDashboard = ({ user, onLogout }) => {
  const [active, setActive] = useState("overview");
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState({ category: "", stage: "" });
  const [favs, setFavs] = useState([2]);
  const [msgs, setMsgs] = useState([
    { from: "HealthTech Solutions", text: "Thank you for your interest! We'd love to discuss further.", time: "Yesterday", mine: false },
    { from: "Me", text: "Great! Can you share your latest financials?", time: "Yesterday", mine: true },
  ]);
  const nav = [
    { id: "overview", icon: Home, label: "Overview" },
    { id: "browse", icon: Search, label: "Browse Startups" },
    { id: "favourites", icon: Star, label: "Favourites" },
    { id: "portfolio", icon: TrendingUp, label: "My Investments" },
    { id: "messages", icon: MessageSquare, label: "Messages", badge: 1 },
  ];
  const filtered = STARTUPS.filter(s => s.status === "approved" && (!filter.category || s.category === filter.category) && (!filter.stage || s.stage === filter.stage));
  const titles = { overview: "Investor Dashboard", browse: "Browse Startups", favourites: "My Favourites", portfolio: "My Investments", messages: "Messages" };

  return (
    <div className="flex h-screen bg-blue-100 overflow-hidden">
      <Sidebar items={nav} active={active} onSelect={id => { setSelected(null); setActive(id); }} user={user} onLogout={onLogout} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar title={titles[active]} />
        <div className="flex-1 overflow-y-auto p-6">

          {active === "overview" && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard icon={DollarSign} label="Total Invested" value="$180K" sub="Across 2 startups" color="#2563eb" />
                <StatCard icon={Briefcase} label="Active Investments" value="2" sub="HealthTech, FinFlow" color="#7c3aed" />
                <StatCard icon={Star} label="Favourited" value="1" sub="Startup saved" color="#d97706" />
                <StatCard icon={TrendingUp} label="Avg. Return Est." value="22%" sub="Portfolio average" color="#059669" />
              </div>
              <div className="bg-blue-50 rounded-2xl p-5 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-4">Platform Activity</h3>
                <ResponsiveContainer width="100%" height={140}>
                  <BarChart data={ACTIVITY_DATA}><CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="month" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} /><Tooltip /><Bar dataKey="startups" name="New Startups" fill="#3b82f6" radius={[4,4,0,0]} /><Bar dataKey="investors" name="Active Investors" fill="#7c3aed" radius={[4,4,0,0]} /></BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-blue-50 rounded-2xl p-5 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-3">My Portfolio</h3>
                {STARTUPS.slice(0, 2).map(s => (
                  <div key={s.id} className="py-3 border-b border-slate-50 last:border-0">
                    <div className="flex items-center justify-between mb-1"><p className="text-sm font-medium text-slate-700">{s.name}</p><Badge label={s.category} color="blue" /></div>
                    <ProgressBar value={s.raised} max={s.required} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === "browse" && !selected && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2 flex-1 min-w-40">
                  <Search size={14} className="text-slate-400" />
                  <input placeholder="Search startups..." className="text-sm outline-none flex-1 text-slate-700 bg-transparent" />
                </div>
                <select value={filter.category} onChange={e => setFilter({ ...filter, category: e.target.value })} className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-600 outline-none bg-white">
                  <option value="">All Categories</option>
                  {["Health", "FinTech", "EdTech"].map(c => <option key={c}>{c}</option>)}
                </select>
                <select value={filter.stage} onChange={e => setFilter({ ...filter, stage: e.target.value })} className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-600 outline-none bg-white">
                  <option value="">All Stages</option>
                  {["Seed", "Series A"].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filtered.map(s => (
                  <div key={s.id} className="bg-blue-50 rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2"><h3 className="font-semibold text-slate-800">{s.name}</h3>{s.verified && <CheckCircle size={13} className="text-blue-500" />}</div>
                        <p className="text-xs text-slate-400 mt-0.5">{s.founder}</p>
                      </div>
                      <button onClick={() => setFavs(f => f.includes(s.id) ? f.filter(x => x !== s.id) : [...f, s.id])} className={favs.includes(s.id) ? "text-amber-500" : "text-slate-300 hover:text-slate-500"}>
                        <Star size={16} fill={favs.includes(s.id) ? "currentColor" : "none"} />
                      </button>
                    </div>
                    <div className="flex gap-2 mb-3"><Badge label={s.category} color="blue" /><Badge label={s.stage} color="purple" /></div>
                    <p className="text-xs text-slate-500 mb-3 leading-relaxed">{s.vision}</p>
                    <ProgressBar value={s.raised} max={s.required} />
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-slate-500">{s.equity} equity · {s.interested} interested</span>
                      <button onClick={() => setSelected(s)} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700">View Details</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === "browse" && selected && (
            <div className="max-w-2xl">
              <button onClick={() => setSelected(null)} className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 mb-4"><X size={14} /> Back to list</button>
              <div className="bg-blue-50 rounded-2xl p-6 border border-slate-100 shadow-sm">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2"><h2 className="text-xl font-semibold text-slate-800">{selected.name}</h2>{selected.verified && <Badge label="Verified" color="green" />}</div>
                    <p className="text-sm text-slate-500 mt-1">Founded by {selected.founder}</p>
                  </div>
                  <div className="flex gap-2"><Badge label={selected.category} color="blue" /><Badge label={selected.stage} color="purple" /></div>
                </div>
                <p className="text-sm text-slate-600 mb-4 leading-relaxed">{selected.description}</p>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[["Required", `$${selected.required.toLocaleString()}`], ["Equity", selected.equity], ["Interested", selected.interested]].map(([l, v]) => (
                    <div key={l} className="bg-slate-50 rounded-xl p-3 text-center"><p className="text-xs text-slate-400">{l}</p><p className="font-semibold text-slate-800">{v}</p></div>
                  ))}
                </div>
                <ProgressBar value={selected.raised} max={selected.required} />
                <div className="flex gap-3 mt-5">
                  <button onClick={() => { setActive("messages"); setSelected(null); }} className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 flex items-center justify-center gap-2"><MessageSquare size={14} /> Message</button>
                  <button className="flex-1 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-700 flex items-center justify-center gap-2"><DollarSign size={14} /> Send Interest</button>
                </div>
              </div>
            </div>
          )}

          {active === "favourites" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
              {STARTUPS.filter(s => favs.includes(s.id)).length === 0 ? (
                <div className="col-span-2 text-center py-12 text-slate-400"><Star size={32} className="mx-auto mb-3 opacity-30" /><p className="text-sm">No favourites yet. Star startups while browsing.</p></div>
              ) : STARTUPS.filter(s => favs.includes(s.id)).map(s => (
                <div key={s.id} className="bg-blue-50 rounded-2xl p-5 border border-slate-100 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2"><h3 className="font-semibold text-slate-800">{s.name}</h3>{s.verified && <CheckCircle size={13} className="text-blue-500" />}</div>
                    <Star size={16} className="text-amber-500" fill="currentColor" />
                  </div>
                  <div className="flex gap-2 mb-3"><Badge label={s.category} color="blue" /><Badge label={s.stage} color="purple" /></div>
                  <ProgressBar value={s.raised} max={s.required} />
                </div>
              ))}
            </div>
          )}

          {active === "portfolio" && (
            <div className="max-w-2xl space-y-4">
              {STARTUPS.slice(0, 2).map((s, i) => (
                <div key={s.id} className="bg-blue-50 rounded-2xl p-5 border border-slate-100 shadow-sm">
                  <div className="flex items-start justify-between mb-3">
                    <div><h3 className="font-semibold text-slate-800">{s.name}</h3><p className="text-xs text-slate-400">Invested {i === 0 ? "Jan 20, 2026" : "Feb 1, 2026"}</p></div>
                    <Badge label="Active" color="green" />
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-3">
                    {[["My Investment", i === 0 ? "$50K" : "$130K"], ["Equity Stake", s.equity], ["Status", "Growing"]].map(([l, v]) => (
                      <div key={l} className="bg-slate-50 rounded-lg p-2.5 text-center"><p className="text-xs text-slate-400">{l}</p><p className={`font-semibold text-sm ${l === "Status" ? "text-emerald-600" : "text-slate-800"}`}>{v}</p></div>
                    ))}
                  </div>
                  <ProgressBar value={s.raised} max={s.required} />
                </div>
              ))}
            </div>
          )}

          {active === "messages" && <ChatUI messages={msgs} setMessages={setMsgs} />}
        </div>
      </div>
    </div>
  );
};

// ─── Admin Dashboard ──────────────────────────────────────────────────────────
const AdminDashboard = ({ user, onLogout }) => {
  const [active, setActive] = useState("overview");
  const [startups, setStartups] = useState(STARTUPS);
  const pending = startups.filter(s => s.status === "pending");
  const approved = startups.filter(s => s.status === "approved");

  const nav = [
    { id: "overview", icon: Home, label: "Overview" },
    { id: "approvals", icon: Clock, label: "Pending Approvals", badge: pending.length || null },
    { id: "users", icon: Users, label: "User Management" },
    { id: "analytics", icon: BarChart2, label: "Analytics" },
    { id: "settings", icon: Shield, label: "System Settings" },
  ];
  const titles = { overview: "Admin Overview", approvals: "Pending Approvals", users: "User Management", analytics: "Analytics", settings: "System Settings" };

  return (
    <div className="flex h-screen bg-blue-100 overflow-hidden">
      <Sidebar items={nav} active={active} onSelect={setActive} user={user} onLogout={onLogout} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar title={titles[active]} />
        <div className="flex-1 overflow-y-auto p-6">

          {active === "overview" && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard icon={Rocket} label="Total Startups" value={startups.length} sub={`${approved.length} approved`} color="#2563eb" />
                <StatCard icon={Users} label="Total Users" value="124" sub="+8 this week" color="#7c3aed" />
                <StatCard icon={Clock} label="Pending Review" value={pending.length} sub="Awaiting approval" color="#d97706" />
                <StatCard icon={DollarSign} label="Total Funding" value="$730K" sub="Across all startups" color="#059669" />
              </div>
              <div className="bg-blue-50 rounded-2xl p-5 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-4">Platform Activity (6 months)</h3>
                <ResponsiveContainer width="100%" height={150}>
                  <BarChart data={ACTIVITY_DATA}><CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="month" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} /><Tooltip /><Bar dataKey="startups" name="New Startups" fill="#3b82f6" radius={[4,4,0,0]} /><Bar dataKey="investors" name="Active Investors" fill="#7c3aed" radius={[4,4,0,0]} /></BarChart>
                </ResponsiveContainer>
              </div>
              {pending.length > 0 && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center gap-3">
                  <AlertCircle size={20} className="text-amber-500 flex-shrink-0" />
                  <div><p className="text-sm font-medium text-amber-800">{pending.length} startup{pending.length > 1 ? "s" : ""} awaiting your approval</p>
                    <button onClick={() => setActive("approvals")} className="text-xs text-amber-700 underline mt-0.5">Review now →</button></div>
                </div>
              )}
            </div>
          )}

          {active === "approvals" && (
            <div className="max-w-2xl space-y-4">
              {startups.filter(s => s.status !== "approved").length === 0 ? (
                <div className="bg-blue-50 rounded-2xl p-10 text-center border border-slate-100">
                  <CheckCircle size={40} className="text-emerald-500 mx-auto mb-3" />
                  <p className="font-semibold text-slate-700">All caught up!</p>
                  <p className="text-sm text-slate-400 mt-1">No pending approvals at this time.</p>
                </div>
              ) : startups.filter(s => s.status !== "approved").map(s => (
                <div key={s.id} className={`bg-blue-50 rounded-2xl p-5 border shadow-sm ${s.status === "rejected" ? "border-red-100 opacity-60" : "border-slate-100"}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2"><h3 className="font-semibold text-slate-800">{s.name}</h3><Badge label={s.status === "rejected" ? "Rejected" : "Pending"} color={s.status === "rejected" ? "red" : "amber"} /></div>
                      <p className="text-xs text-slate-400 mt-0.5">by {s.founder} · Submitted {s.date}</p>
                    </div>
                    <div className="flex gap-1"><Badge label={s.category} color="blue" /></div>
                  </div>
                  <p className="text-sm text-slate-600 mb-3 leading-relaxed">{s.description}</p>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-slate-50 rounded-lg p-2.5"><p className="text-xs text-slate-400">Required Funding</p><p className="font-semibold text-slate-800">${s.required.toLocaleString()}</p></div>
                    <div className="bg-slate-50 rounded-lg p-2.5"><p className="text-xs text-slate-400">Equity Offered</p><p className="font-semibold text-slate-800">{s.equity}</p></div>
                  </div>
                  {s.status === "pending" && (
                    <div className="flex gap-2">
                      <button onClick={() => setStartups(ss => ss.map(x => x.id === s.id ? { ...x, status: "approved" } : x))} className="flex-1 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 flex items-center justify-center gap-1"><CheckCircle size={14} /> Approve</button>
                      <button onClick={() => setStartups(ss => ss.map(x => x.id === s.id ? { ...x, status: "rejected" } : x))} className="flex-1 py-2 bg-red-50 text-red-600 border border-red-100 rounded-lg text-sm font-medium hover:bg-red-100 flex items-center justify-center gap-1"><X size={14} /> Reject</button>
                      <button className="px-3 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 flex items-center gap-1"><Eye size={14} /> View</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {active === "users" && (
            <div className="max-w-3xl">
              <div className="bg-blue-50 rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-700">Registered Users</h3>
                  <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5">
                    <Search size={13} className="text-slate-400" />
                    <input placeholder="Search users..." className="text-xs outline-none bg-transparent text-slate-700 w-28" />
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50"><tr>{["User", "Role", "Status", "Joined", "Actions"].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>)}</tr></thead>
                    <tbody>
                      {[
                        { name: "MD Maruf", email: "maruf@startup.com", role: "startup", status: "verified", joined: "Feb 5" },
                        { name: "Farhana Saki", email: "farhana@startup.com", role: "startup", status: "verified", joined: "Feb 7" },
                        { name: "Alex Reeves", email: "alex@invest.com", role: "investor", status: "verified", joined: "Jan 20" },
                        { name: "Sarah Kim", email: "sarah@vc.com", role: "investor", status: "pending", joined: "Feb 12" },
                        { name: "Sujon Ahmed", email: "sujon@startup.com", role: "startup", status: "verified", joined: "Feb 5" },
                      ].map((u, i) => (
                        <tr key={i} className="border-t border-slate-50 hover:bg-slate-50/50">
                          <td className="px-4 py-3"><div className="flex items-center gap-2"><AvatarIcon name={u.name} size={28} /><div><p className="font-medium text-slate-800 text-xs">{u.name}</p><p className="text-slate-400 text-xs">{u.email}</p></div></div></td>
                          <td className="px-4 py-3"><Badge label={u.role} color={u.role === "investor" ? "purple" : "blue"} /></td>
                          <td className="px-4 py-3"><Badge label={u.status} color={u.status === "verified" ? "green" : "amber"} /></td>
                          <td className="px-4 py-3 text-xs text-slate-500">{u.joined}</td>
                          <td className="px-4 py-3"><div className="flex gap-1"><button className="px-2 py-1 text-xs border border-amber-200 text-amber-700 rounded hover:bg-amber-50">Warn</button><button className="px-2 py-1 text-xs border border-red-200 text-red-600 rounded hover:bg-red-50">Block</button></div></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {active === "analytics" && (
            <div className="space-y-5 max-w-3xl">
              <div className="grid grid-cols-2 gap-5">
                <div className="bg-blue-50 rounded-2xl p-5 border border-slate-100 shadow-sm">
                  <h3 className="text-sm font-semibold text-slate-700 mb-4">Startups by Category</h3>
                  <div className="space-y-3">
                    {INVEST_DATA.map(d => (
                      <div key={d.name}>
                        <div className="flex justify-between text-xs text-slate-500 mb-1"><span>{d.name}</span><span>{d.value}%</span></div>
                        <div className="h-2 bg-slate-100 rounded-full"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${d.value}%` }} /></div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-blue-50 rounded-2xl p-5 border border-slate-100 shadow-sm">
                  <h3 className="text-sm font-semibold text-slate-700 mb-4">Funding Trend</h3>
                  <ResponsiveContainer width="100%" height={155}>
                    <LineChart data={FUNDING_DATA}><CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="month" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} /><Tooltip /><Line type="monotone" dataKey="amount" stroke="#2563eb" strokeWidth={2} dot={{ r: 3 }} /></LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="bg-blue-50 rounded-2xl p-5 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-4">Key Metrics</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[["Approval Rate", "73%"], ["Avg. Funding Goal", "$250K"], ["Avg. Match Time", "8 days"], ["Active Chats", "34"]].map(([l, v]) => (
                    <div key={l} className="bg-slate-50 rounded-xl p-3 text-center"><p className="text-lg font-semibold text-slate-800">{v}</p><p className="text-xs text-slate-400 mt-0.5">{l}</p></div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {active === "settings" && (
            <div className="max-w-2xl space-y-3">
              {[
                { title: "System Availability Monitoring", desc: "Monitor uptime and alert on downtime. Checks every 5 minutes.", status: "Active" },
                { title: "Automatic Data Backup", desc: "Secure daily backup at 2:00 AM. Last backup: Today 2:00 AM.", status: "Active" },
                { title: "Email Notifications", desc: "Send system alerts and announcements to users via email.", status: "Active" },
                { title: "Maintenance Mode", desc: "Take the platform offline temporarily for maintenance.", status: "Off" },
                { title: "Two-Factor Authentication", desc: "Require OTP for all user logins.", status: "Active" },
              ].map(s => (
                <div key={s.title} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center justify-between">
                  <div><p className="font-medium text-slate-800 text-sm">{s.title}</p><p className="text-xs text-slate-400 mt-0.5">{s.desc}</p></div>
                  <Badge label={s.status} color={s.status === "Active" ? "green" : "gray"} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState(null);

  const handleLogin = (u) => { setUser(u); setPage(u.role + "-dash"); };
  const handleLogout = () => { setUser(null); setPage("landing"); };

  if (page === "landing") return <LandingPage onNav={setPage} />;
  if (page === "login") return <LoginPage onLogin={handleLogin} onNav={setPage} />;
  if (page === "register") return <RegisterPage onLogin={handleLogin} onNav={setPage} />;
  if (page === "demo-startup") return <StartupDashboard user={{ name: "MD Maruf", role: "startup" }} onLogout={handleLogout} />;
  if (page === "demo-investor") return <InvestorDashboard user={{ name: "Alex Reeves", role: "investor" }} onLogout={handleLogout} />;
  if (page === "demo-admin") return <AdminDashboard user={{ name: "Admin Selim", role: "admin" }} onLogout={handleLogout} />;
  if (page === "startup-dash") return <StartupDashboard user={user} onLogout={handleLogout} />;
  if (page === "investor-dash") return <InvestorDashboard user={user} onLogout={handleLogout} />;
  if (page === "admin-dash") return <AdminDashboard user={user} onLogout={handleLogout} />;
  return <LandingPage onNav={setPage} />;
}
