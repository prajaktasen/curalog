import React, { useState, useEffect } from 'react';

// ── STYLES ──────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --plum: #6b3fa0; --lavender: #c4a8e8; --blush: #f2c4d8;
    --surface: #ffffff; --surface2: #faf7fe; --border: #e8dff5;
    --text: #2d1f42; --text-muted: #8b7aa0;
    --danger: #e87a7a; --success: #7ac4a8;
    --radius: 16px;
    --shadow: 0 4px 24px rgba(107,63,160,0.10);
    --shadow-lg: 0 12px 48px rgba(107,63,160,0.18);
  }

  body { font-family: 'DM Sans', sans-serif; color: var(--text); min-height: 100vh; }

  .day-bg { background: linear-gradient(135deg, #b8deff 0%, #fce4f5 50%, #fff4c2 100%); min-height: 100vh; transition: background 1s ease; }
  .night-bg { background: linear-gradient(135deg, #04020f 0%, #130826 50%, #0a1628 100%); min-height: 100vh; transition: background 1s ease; }
  .night-bg { --plum: #b07ee8; --lavender: #7a5aad; --blush: #6b3a5a; --text: #e2d4f8; --text-muted: #9880be; --surface: #160d2a; --surface2: #1e1238; --border: #2e1d50; --shadow: 0 4px 24px rgba(0,0,0,0.4); --shadow-lg: 0 12px 48px rgba(0,0,0,0.6); }
  .night-bg .card { background: var(--surface); border-color: var(--border); }
  .night-bg h1, .night-bg h2 { color: var(--plum); }
  .night-bg .dash-card { background: var(--surface2); border-color: var(--border); }
  .night-bg .dash-card:hover { border-color: var(--plum); }
  .night-bg .field input, .night-bg .field textarea { background: var(--surface2); color: var(--text); border-color: var(--border); }
  .night-bg .btn-ghost { color: var(--plum); border-color: var(--border); }
  .night-bg .btn-ghost:hover { background: var(--surface2); }
  .night-bg .reminder-item, .night-bg .log-entry, .night-bg .appt-form,
  .night-bg .upcoming-box, .night-bg .mood-bar, .night-bg .ai-box,
  .night-bg .welcome-text { background: var(--surface2); border-color: var(--border); }
  .night-bg .cal-day { background: var(--surface2); border-color: var(--border); color: var(--text); }
  .night-bg .cal-day.today { border-color: var(--plum); background: #2a1550; }
  .night-bg .cal-day:hover { border-color: var(--plum); background: var(--surface); }
  .night-bg .back-btn { color: var(--text-muted); }
  .night-bg .back-btn:hover { color: var(--plum); }
  .night-bg .log-body { color: var(--text); }
  .night-bg .search-bar { background: var(--surface2); color: var(--text); border-color: var(--border); }

  .page { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 2rem 1rem; }

  .card { background: var(--surface); border-radius: var(--radius); box-shadow: var(--shadow-lg); padding: 2.5rem 2rem; width: 100%; max-width: 420px; border: 1px solid var(--border); }
  .card-wide { max-width: 720px; }

  h1 { font-family: 'DM Serif Display', serif; font-size: 2.4rem; color: var(--plum); margin-bottom: 0.3rem; line-height: 1.1; }
  h2 { font-family: 'DM Serif Display', serif; font-size: 1.8rem; color: var(--plum); margin-bottom: 1.2rem; }
  h3 { font-size: 1rem; font-weight: 600; color: var(--text-muted); margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 0.08em; }
  .subtitle { color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.8rem; }

  .field { margin-bottom: 1rem; }
  .field label { display: block; font-size: 0.82rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.4rem; }
  .field input, .field textarea { width: 100%; padding: 0.75rem 1rem; border: 1.5px solid var(--border); border-radius: 10px; font-family: 'DM Sans', sans-serif; font-size: 0.95rem; background: var(--surface2); color: var(--text); outline: none; transition: border-color 0.2s, box-shadow 0.2s; }
  .field input:focus, .field textarea:focus { border-color: var(--lavender); box-shadow: 0 0 0 3px rgba(196,168,232,0.2); }
  .field textarea { resize: vertical; min-height: 120px; }

  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.4rem; padding: 0.75rem 1.5rem; border-radius: 10px; font-family: 'DM Sans', sans-serif; font-size: 0.95rem; font-weight: 600; border: none; cursor: pointer; transition: all 0.2s ease; }
  .btn-primary { background: linear-gradient(135deg, var(--plum), #9b5fd0); color: white; box-shadow: 0 4px 16px rgba(107,63,160,0.3); width: 100%; padding: 0.9rem; }
  .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(107,63,160,0.4); }
  .btn-ghost { background: transparent; color: var(--plum); border: 1.5px solid var(--border); }
  .btn-ghost:hover { background: var(--surface2); }
  .btn-sm { padding: 0.5rem 1rem; font-size: 0.85rem; border-radius: 8px; }

  .link-text { color: var(--plum); cursor: pointer; font-weight: 500; text-decoration: underline; text-underline-offset: 2px; background: none; border: none; font-family: inherit; font-size: inherit; }
  .msg-error { background: #fdf0f0; border: 1px solid #f5c5c5; color: #c05050; border-radius: 8px; padding: 0.7rem 1rem; font-size: 0.88rem; margin-top: 0.8rem; }
  .divider { display: flex; align-items: center; gap: 0.8rem; margin: 1.2rem 0; color: var(--text-muted); font-size: 0.82rem; }
  .divider::before, .divider::after { content: ''; flex: 1; height: 1px; background: var(--border); }

  /* DASHBOARD */
  .greeting-time { font-size: 0.85rem; color: var(--text-muted); font-weight: 500; margin-bottom: 0.2rem; }
  .dashboard-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-top: 1rem; }
  .dash-card { background: var(--surface); border: 1.5px solid var(--border); border-radius: var(--radius); padding: 1.5rem; cursor: pointer; transition: all 0.2s; text-align: left; display: flex; flex-direction: column; gap: 0.4rem; }
  .dash-card:hover { border-color: var(--lavender); box-shadow: var(--shadow); transform: translateY(-2px); }
  .dash-icon { font-size: 1.8rem; }
  .dash-label { font-weight: 600; color: var(--text); font-size: 1rem; }
  .dash-desc { font-size: 0.82rem; color: var(--text-muted); }
  .welcome-text { background: var(--surface2); border: 1px solid var(--border); border-radius: 12px; padding: 1rem 1.2rem; font-size: 0.95rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 0.8rem; }

  /* MOOD */
  .mood-bar { background: var(--surface2); border: 1.5px solid var(--border); border-radius: 12px; padding: 1rem 1.2rem; margin-bottom: 0.8rem; }
  .mood-title { font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em; color: var(--text-muted); margin-bottom: 0.7rem; }
  .mood-options { display: flex; gap: 0.5rem; flex-wrap: wrap; }
  .mood-btn { font-size: 1.4rem; background: none; border: 2px solid transparent; border-radius: 10px; padding: 0.3rem 0.5rem; cursor: pointer; transition: all 0.15s; }
  .mood-btn:hover { background: var(--surface); border-color: var(--border); transform: scale(1.1); }
  .mood-btn.selected { border-color: var(--plum); background: var(--surface); transform: scale(1.15); }
  .mood-label { font-size: 0.8rem; color: var(--text-muted); margin-top: 0.5rem; }

  /* UPCOMING */
  .upcoming-box { background: var(--surface2); border: 1.5px solid var(--border); border-radius: 12px; padding: 1rem 1.2rem; margin-bottom: 0.8rem; }
  .upcoming-title { font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em; color: var(--text-muted); margin-bottom: 0.6rem; }
  .upcoming-item { display: flex; align-items: center; gap: 0.6rem; padding: 0.4rem 0; border-bottom: 1px solid var(--border); font-size: 0.88rem; }
  .upcoming-item:last-child { border-bottom: none; }
  .upcoming-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--lavender); flex-shrink: 0; }
  .upcoming-dot.soon { background: #e8a87a; }
  .upcoming-msg { font-weight: 500; color: var(--text); flex: 1; }
  .upcoming-when { font-size: 0.78rem; color: var(--text-muted); white-space: nowrap; }

  /* BACK BTN */
  .back-btn { display: inline-flex; align-items: center; gap: 0.4rem; background: none; border: none; color: var(--text-muted); font-family: 'DM Sans', sans-serif; font-size: 0.9rem; cursor: pointer; padding: 0.5rem 0; margin-bottom: 1.5rem; font-weight: 500; transition: color 0.2s; }
  .back-btn:hover { color: var(--plum); }

  /* REMINDER */
  .reminder-item { background: var(--surface2); border: 1.5px solid var(--border); border-radius: 12px; padding: 1rem 1.2rem; margin-bottom: 0.75rem; display: flex; justify-content: space-between; align-items: center; }
  .reminder-time { font-size: 0.8rem; color: var(--text-muted); margin-top: 0.2rem; }
  .reminder-inputs { display: flex; gap: 0.6rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
  .reminder-inputs .field { flex: 1; min-width: 140px; margin-bottom: 0; }

  /* HEALTH LOG */
  .log-entry { display: flex; background: var(--surface2); border: 1.5px solid var(--border); border-radius: 12px; overflow: hidden; margin-bottom: 0.75rem; }
  .log-stamp { background: linear-gradient(135deg, var(--lavender), var(--blush)); padding: 1rem; min-width: 110px; font-size: 0.75rem; font-weight: 600; color: var(--plum); display: flex; align-items: center; justify-content: center; text-align: center; line-height: 1.4; }
  .log-body { padding: 1rem; font-size: 0.9rem; line-height: 1.5; color: var(--text); flex: 1; }
  .log-mood { font-size: 1.1rem; margin-right: 0.4rem; }

  /* AI BOX */
  .ai-box { background: var(--surface2); border: 1.5px solid var(--border); border-radius: 12px; padding: 1.2rem; margin-top: 1.2rem; }
  .ai-box-title { font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em; color: var(--text-muted); margin-bottom: 0.6rem; }
  .ai-box-text { font-size: 0.9rem; color: var(--text); line-height: 1.6; }
  .ai-loading { display: flex; align-items: center; gap: 0.5rem; color: var(--text-muted); font-size: 0.88rem; }
  .ai-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--lavender); animation: pulse 1.2s infinite; }
  .ai-dot:nth-child(2) { animation-delay: 0.2s; }
  .ai-dot:nth-child(3) { animation-delay: 0.4s; }
  @keyframes pulse { 0%,100%{opacity:0.3;transform:scale(0.8)}50%{opacity:1;transform:scale(1.2)} }

  /* CALENDAR */
  .cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; margin-top: 1rem; }
  .cal-header { text-align: center; font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; padding: 0.5rem 0; }
  .cal-day { aspect-ratio: 1; border-radius: 10px; border: 1.5px solid var(--border); padding: 0.4rem; cursor: pointer; background: var(--surface2); transition: all 0.15s; display: flex; flex-direction: column; align-items: flex-start; min-height: 70px; font-size: 0.85rem; font-weight: 600; }
  .cal-day:hover { border-color: var(--lavender); background: var(--surface); }
  .cal-day.today { border-color: var(--plum); background: #f3ebfc; }
  .cal-day.selected { background: var(--plum); color: white; border-color: var(--plum); }
  .cal-day.empty { background: transparent; border-color: transparent; cursor: default; }
  .cal-nav { display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem; }
  .cal-appt { background: rgba(196,168,232,0.25); color: var(--plum); border-radius: 6px; padding: 2px 6px; font-size: 0.7rem; font-weight: 600; margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
  .cal-day.selected .cal-appt { background: rgba(255,255,255,0.25); color: white; }
  .cal-mood-emoji { font-size: 0.85rem; margin-top: 2px; }
  .appt-form { margin-top: 1.5rem; background: var(--surface2); border: 1.5px solid var(--border); border-radius: 12px; padding: 1.2rem; }
  .appt-form h3 { margin-bottom: 0.8rem; }
  .appt-row { display: flex; gap: 0.6rem; }
  .appt-row .field { flex: 1; margin-bottom: 0; }

  .scroll-area { max-height: 380px; overflow-y: auto; padding-right: 4px; }
  .empty-state { text-align: center; padding: 2rem; color: var(--text-muted); font-size: 0.9rem; }
  .empty-state .empty-icon { font-size: 2.5rem; margin-bottom: 0.5rem; }
  .search-bar { width: 100%; padding: 0.65rem 1rem; border: 1.5px solid var(--border); border-radius: 10px; font-family: 'DM Sans', sans-serif; font-size: 0.9rem; background: var(--surface2); color: var(--text); outline: none; margin-bottom: 1rem; }
  .search-bar:focus { border-color: var(--lavender); }
`;

// ── HELPERS ──────────────────────────────────────────────────────────────────
function useRoute() {
  const [route, setRoute] = useState(window.location.hash || '#/create-account');
  useEffect(() => {
    const h = () => setRoute(window.location.hash || '#/create-account');
    window.addEventListener('hashchange', h);
    return () => window.removeEventListener('hashchange', h);
  }, []);
  return { route, navigate: (p) => { window.location.hash = p; } };
}

const getUsers = () => { try { return JSON.parse(localStorage.getItem('users')) || []; } catch { return []; } };
const saveUsers = (u) => localStorage.setItem('users', JSON.stringify(u));
const getCurrentUser = () => { try { return JSON.parse(localStorage.getItem('currentUser')); } catch { return null; } };
const setCurrentUser = (u) => localStorage.setItem('currentUser', JSON.stringify(u));
const getReminders = () => { try { return JSON.parse(localStorage.getItem('reminders')) || []; } catch { return []; } };
const saveReminders = (r) => localStorage.setItem('reminders', JSON.stringify(r));
const getHealthLogs = () => { try { return JSON.parse(localStorage.getItem('healthLogs')) || []; } catch { return []; } };
const saveHealthLogs = (l) => localStorage.setItem('healthLogs', JSON.stringify(l));
const getAppointments = () => { try { return JSON.parse(localStorage.getItem('appointments')) || {}; } catch { return {}; } };
const saveAppointments = (a) => localStorage.setItem('appointments', JSON.stringify(a));
const getMoods = () => { try { return JSON.parse(localStorage.getItem('moods')) || {}; } catch { return {}; } };
const saveMoods = (m) => localStorage.setItem('moods', JSON.stringify(m));

const MOODS = [
  { emoji: '😄', label: 'Great' },
  { emoji: '🙂', label: 'Good' },
  { emoji: '😐', label: 'Okay' },
  { emoji: '😔', label: 'Low' },
  { emoji: '😩', label: 'Rough' },
];

function getGreeting(h) {
  if (h < 12) return 'Good morning ☀️';
  if (h < 17) return 'Good afternoon 🌤️';
  return 'Good evening 🌙';
}

function timeUntil(dateStr) {
  const diff = new Date(dateStr) - new Date();
  if (diff < 0) return 'past';
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `in ${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `in ${hrs}h`;
  return `in ${Math.floor(hrs / 24)}d`;
}

// ── CREATE ACCOUNT ────────────────────────────────────────────────────────────
function CreateAccount({ navigate }) {
  const [form, setForm] = useState({ name:'', email:'', password:'', children:'', spouse:'', caretaker:'', location:'' });
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const users = getUsers();
    if (users.find(u => u.email === form.email)) { setError('Email already exists.'); return; }
    users.push(form); saveUsers(users); setCurrentUser(form); navigate('#/dashboard');
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Create Account</h2>
        <p className="subtitle">Let's get you set up ✨</p>
        <form onSubmit={submit}>
          {[['name','Name','Your full name'],['email','Email','you@email.com'],['password','Password','Choose a password']].map(([k,l,ph]) => (
            <div className="field" key={k}>
              <label>{l}</label>
              <input type={k==='password'?'password':k==='email'?'email':'text'} placeholder={ph} required value={form[k]} onChange={set(k)} />
            </div>
          ))}
          <div className="divider">optional details</div>
          {[['children','Children','Names or N/A'],['spouse','Spouse','Name or N/A'],['caretaker','Caretaker','Name or N/A'],['location','Location','Your city']].map(([k,l,ph]) => (
            <div className="field" key={k}><label>{l}</label><input type="text" placeholder={ph} value={form[k]} onChange={set(k)} /></div>
          ))}
          <button type="submit" className="btn btn-primary" style={{marginTop:'0.5rem'}}>Create Account</button>
        </form>
        {error && <div className="msg-error">{error} <button className="link-text" onClick={() => navigate('#/login')}>Log in</button></div>}
        <p style={{marginTop:'1rem', fontSize:'0.88rem', color:'var(--text-muted)', textAlign:'center'}}>
          Already have an account? <button className="link-text" onClick={() => navigate('#/login')}>Sign in</button>
        </p>
      </div>
    </div>
  );
}

// ── LOGIN ─────────────────────────────────────────────────────────────────────
function Login({ navigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const user = getUsers().find(u => u.email === email && u.password === password);
    if (user) { setCurrentUser(user); navigate('#/dashboard'); }
    else setError('Incorrect email or password.');
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Welcome back</h2>
        <p className="subtitle">Sign in to continue 👋</p>
        <form onSubmit={submit}>
          <div className="field"><label>Email</label><input type="email" placeholder="you@email.com" required value={email} onChange={e => setEmail(e.target.value)} /></div>
          <div className="field"><label>Password</label><input type="password" placeholder="Your password" required value={password} onChange={e => setPassword(e.target.value)} /></div>
          <button type="submit" className="btn btn-primary" style={{marginTop:'0.5rem'}}>Sign In</button>
        </form>
        {error && <div className="msg-error">{error}</div>}
        <p style={{marginTop:'1rem', fontSize:'0.88rem', color:'var(--text-muted)', textAlign:'center'}}>
          No account? <button className="link-text" onClick={() => navigate('#/create-account')}>Create one</button>
        </p>
      </div>
    </div>
  );
}

// ── DASHBOARD ─────────────────────────────────────────────────────────────────
function Dashboard({ navigate }) {
  const [user, setUser] = useState(getCurrentUser);
  const [moods, setMoods] = useState(getMoods);
  const [hour] = useState(new Date().getHours());

  useEffect(() => { setUser(getCurrentUser()); }, []);

  const todayKey = new Date().toDateString();
  const todayMood = moods[todayKey];

  const selectMood = (emoji) => {
    const updated = { ...moods, [todayKey]: emoji };
    setMoods(updated); saveMoods(updated);
  };

  const name = user?.name || 'Friend';
  const sentences = [];
  if (user?.children && user.children !== 'N/A') {
    const n = user.children.trim();
    sentences.push(n.includes(',') ? `Your children are ${n}.` : `Your child is ${n}.`);
  }
  if (user?.spouse && user.spouse !== 'N/A') sentences.push(`Your partner is ${user.spouse}.`);
  if (user?.caretaker && user.caretaker !== 'N/A') sentences.push(`Your caretaker is ${user.caretaker}.`);
  if (user?.location) sentences.push(`You're based in ${user.location}.`);

  const upcoming = getReminders()
    .filter(r => new Date(r.time) > new Date())
    .sort((a, b) => new Date(a.time) - new Date(b.time))
    .slice(0, 3);

  const logout = () => { localStorage.removeItem('currentUser'); navigate('#/login'); };

  return (
    <div className="page">
      <div className="card card-wide">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'1rem'}}>
          <div>
            <div className="greeting-time">{getGreeting(hour)}</div>
            <h1>Hey, {name}!</h1>
            <p className="subtitle" style={{marginBottom:0}}>Here's your personal hub</p>
          </div>
          <div style={{display:'flex', gap:'0.5rem', flexWrap:'wrap', justifyContent:'flex-end'}}>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('#/settings')}>⚙️ Settings</button>
            <button className="btn btn-ghost btn-sm" onClick={logout}>Sign out</button>
          </div>
        </div>

        {sentences.length > 0 && <div className="welcome-text">{sentences.join(' ')}</div>}

        {/* Mood picker */}
        <div className="mood-bar">
          <div className="mood-title">How are you feeling today?</div>
          <div className="mood-options">
            {MOODS.map(m => (
              <button key={m.emoji} className={`mood-btn${todayMood === m.emoji ? ' selected' : ''}`} onClick={() => selectMood(m.emoji)} title={m.label}>{m.emoji}</button>
            ))}
          </div>
          {todayMood && <div className="mood-label">Today: {todayMood} {MOODS.find(m => m.emoji === todayMood)?.label}</div>}
        </div>

        {/* Upcoming reminders */}
        {upcoming.length > 0 && (
          <div className="upcoming-box">
            <div className="upcoming-title">🔔 Upcoming Reminders</div>
            {upcoming.map((r, i) => {
              const soon = new Date(r.time) - new Date() < 3600000;
              return (
                <div className="upcoming-item" key={i}>
                  <div className={`upcoming-dot${soon ? ' soon' : ''}`} />
                  <div className="upcoming-msg">{r.message}</div>
                  <div className="upcoming-when">{timeUntil(r.time)}</div>
                </div>
              );
            })}
          </div>
        )}

        <div className="dashboard-grid">
          {[
            { icon:'🔔', label:'Reminders', desc:'Set time-based alerts', path:'#/reminder' },
            { icon:'🩺', label:'Health Log', desc:'Track how you feel', path:'#/healthlog' },
            { icon:'📅', label:'Calendar', desc:'Manage appointments', path:'#/calendar' },
          ].map(item => (
            <div className="dash-card" key={item.label} onClick={() => navigate(item.path)}>
              <div className="dash-icon">{item.icon}</div>
              <div className="dash-label">{item.label}</div>
              <div className="dash-desc">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── REMINDERS ─────────────────────────────────────────────────────────────────
function Reminder({ navigate }) {
  const [reminders, setReminders] = useState(getReminders);
  const [msg, setMsg] = useState('');
  const [time, setTime] = useState('');

  useEffect(() => { saveReminders(reminders); }, [reminders]);

  useEffect(() => {
    if ('Notification' in window && Notification.permission !== 'granted') Notification.requestPermission();
    const interval = setInterval(() => {
      setReminders(prev => prev.map(r => {
        if (!r.notified && new Date(r.time) <= new Date() && Notification.permission === 'granted') {
          new Notification('Reminder', { body: r.message });
          return { ...r, notified: true };
        }
        return r;
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const add = () => {
    if (!msg.trim() || !time) return;
    setReminders(prev => [...prev, { message: msg, time, notified: false }]);
    setMsg(''); setTime('');
  };

  const remove = (idx) => setReminders(prev => prev.filter((_, i) => i !== idx));

  const upcoming = reminders.filter(r => new Date(r.time) > new Date()).sort((a,b) => new Date(a.time)-new Date(b.time));
  const past = reminders.filter(r => new Date(r.time) <= new Date()).sort((a,b) => new Date(b.time)-new Date(a.time));

  return (
    <div className="page">
      <div className="card card-wide">
        <button className="back-btn" onClick={() => navigate('#/dashboard')}>← Dashboard</button>
        <h2>Reminders</h2>
        <div className="reminder-inputs">
          <div className="field"><label>Message</label><input type="text" placeholder="Take medication…" value={msg} onChange={e => setMsg(e.target.value)} onKeyDown={e => e.key==='Enter'&&add()} /></div>
          <div className="field"><label>When</label><input type="datetime-local" value={time} onChange={e => setTime(e.target.value)} /></div>
          <div style={{display:'flex', alignItems:'flex-end'}}>
            <button className="btn btn-primary btn-sm" style={{width:'auto', whiteSpace:'nowrap'}} onClick={add}>+ Add</button>
          </div>
        </div>

        {upcoming.length > 0 && <>
          <h3>Upcoming</h3>
          {upcoming.map((r, i) => (
            <div className="reminder-item" key={i}>
              <div><div style={{fontWeight:600}}>{r.message}</div><div className="reminder-time">{new Date(r.time).toLocaleString()} · {timeUntil(r.time)}</div></div>
              <button className="btn btn-ghost btn-sm" onClick={() => remove(reminders.indexOf(r))}>✕</button>
            </div>
          ))}
        </>}

        {past.length > 0 && <>
          <h3 style={{marginTop:'1rem'}}>Past</h3>
          {past.map((r, i) => (
            <div className="reminder-item" key={i} style={{opacity:0.5}}>
              <div><div style={{fontWeight:600}}>{r.message}</div><div className="reminder-time">{new Date(r.time).toLocaleString()}</div></div>
              <button className="btn btn-ghost btn-sm" onClick={() => remove(reminders.indexOf(r))}>✕</button>
            </div>
          ))}
        </>}

        {reminders.length === 0 && <div className="empty-state"><div className="empty-icon">🔔</div>No reminders yet</div>}
      </div>
    </div>
  );
}

// ── HEALTH LOG ────────────────────────────────────────────────────────────────
function HealthLog({ navigate }) {
  const [logs, setLogs] = useState(getHealthLogs);
  const [entry, setEntry] = useState('');
  const [selectedMood, setSelectedMood] = useState('');
  const [search, setSearch] = useState('');
  const [aiInsight, setAiInsight] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => { saveHealthLogs(logs); }, [logs]);

  const add = () => {
    if (!entry.trim()) return;
    setLogs(prev => [{ text: entry, mood: selectedMood, timestamp: new Date().toLocaleString() }, ...prev]);
    setEntry(''); setSelectedMood('');
  };

  const getAiInsight = async () => {
    if (logs.length === 0) return;
    setAiLoading(true); setAiInsight('');
    try {
      const recent = logs.slice(0, 5).map(l => `[${l.timestamp}]${l.mood ? ' Mood: '+l.mood : ''}: ${l.text}`).join('\n');
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{ role: 'user', content: `You are a caring, warm health assistant. Based on these recent health log entries, give a brief (2-3 sentence) empathetic summary of how this person has been doing and one gentle, practical suggestion. Be warm and personal, not clinical.\n\nEntries:\n${recent}` }]
        })
      });
      const data = await res.json();
      setAiInsight(data.content?.[0]?.text || 'Unable to generate insight.');
    } catch { setAiInsight('Could not connect. Please try again.'); }
    setAiLoading(false);
  };

  const filtered = logs.filter(l => l.text.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="page">
      <div className="card card-wide">
        <button className="back-btn" onClick={() => navigate('#/dashboard')}>← Dashboard</button>
        <h2>Health Log</h2>

        <div className="field">
          <label>How are you feeling today?</label>
          <textarea placeholder="Write about your symptoms, mood, energy levels…" value={entry} onChange={e => setEntry(e.target.value)} />
        </div>

        <div style={{marginBottom:'1rem'}}>
          <div style={{fontSize:'0.82rem', fontWeight:600, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'0.5rem'}}>Tag a mood</div>
          <div style={{display:'flex', gap:'0.4rem'}}>
            {MOODS.map(m => (
              <button key={m.emoji} className={`mood-btn${selectedMood===m.emoji?' selected':''}`} onClick={() => setSelectedMood(selectedMood===m.emoji?'':m.emoji)} title={m.label}>{m.emoji}</button>
            ))}
          </div>
        </div>

        <button className="btn btn-primary" onClick={add} style={{marginBottom:'1.5rem'}}>Log Entry</button>

        {logs.length >= 2 && (
          <div className="ai-box">
            <div className="ai-box-title">🤖 AI Health Insight</div>
            {aiLoading ? (
              <div className="ai-loading"><div className="ai-dot"/><div className="ai-dot"/><div className="ai-dot"/><span>Analyzing your entries…</span></div>
            ) : aiInsight ? (
              <div className="ai-box-text">{aiInsight}</div>
            ) : (
              <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
                <span style={{fontSize:'0.88rem', color:'var(--text-muted)'}}>Get a personalized summary of your recent health</span>
                <button className="btn btn-ghost btn-sm" onClick={getAiInsight}>Analyze</button>
              </div>
            )}
          </div>
        )}

        <h3 style={{marginTop:'1.5rem'}}>Past Entries</h3>
        {logs.length > 3 && <input className="search-bar" placeholder="Search entries…" value={search} onChange={e => setSearch(e.target.value)} />}
        <div className="scroll-area">
          {filtered.length === 0
            ? <div className="empty-state"><div className="empty-icon">🩺</div>No entries yet</div>
            : filtered.map((l, i) => (
              <div className="log-entry" key={i}>
                <div className="log-stamp">{l.timestamp}</div>
                <div className="log-body">{l.mood && <span className="log-mood">{l.mood}</span>}{l.text}</div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
}

// ── CALENDAR ──────────────────────────────────────────────────────────────────
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function CalendarPage({ navigate }) {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selected, setSelected] = useState(null);
  const [appointments, setAppointments] = useState(getAppointments);
  const [newAppt, setNewAppt] = useState('');
  const moods = getMoods();

  useEffect(() => { saveAppointments(appointments); }, [appointments]);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month+1, 0).getDate();
  const cells = [...Array(firstDay).fill(null), ...Array.from({length:daysInMonth},(_,i)=>i+1)];

  const prevMonth = () => { if(month===0){setMonth(11);setYear(y=>y-1);}else setMonth(m=>m-1); };
  const nextMonth = () => { if(month===11){setMonth(0);setYear(y=>y+1);}else setMonth(m=>m+1); };

  const dateKey = (d) => new Date(year, month, d).toDateString();
  const isToday = (d) => d && new Date(year,month,d).toDateString()===today.toDateString();
  const isSelected = (d) => d && selected && dateKey(d)===dateKey(selected);

  const addAppt = () => {
    if (!newAppt.trim() || !selected) return;
    const key = dateKey(selected);
    setAppointments(prev => ({ ...prev, [key]: [...(prev[key]||[]), newAppt] }));
    setNewAppt('');
  };

  const removeAppt = (d, idx) => {
    const key = dateKey(d);
    setAppointments(prev => ({ ...prev, [key]: prev[key].filter((_,i)=>i!==idx) }));
  };

  return (
    <div className="page">
      <div className="card card-wide">
        <button className="back-btn" onClick={() => navigate('#/dashboard')}>← Dashboard</button>
        <h2>Calendar</h2>
        <div className="cal-nav">
          <button className="btn btn-ghost btn-sm" onClick={prevMonth}>‹</button>
          <span style={{fontFamily:'DM Serif Display', fontSize:'1.2rem', color:'var(--plum)'}}>{MONTHS[month]} {year}</span>
          <button className="btn btn-ghost btn-sm" onClick={nextMonth}>›</button>
        </div>
        <div className="cal-grid">
          {DAYS.map(d => <div className="cal-header" key={d}>{d}</div>)}
          {cells.map((d, i) => {
            const key = d ? dateKey(d) : null;
            const appts = key ? (appointments[key]||[]) : [];
            const mood = key ? moods[key] : null;
            return (
              <div key={i} className={`cal-day${!d?' empty':''}${isToday(d)?' today':''}${isSelected(d)?' selected':''}`} onClick={() => d && setSelected(d)}>
                {d && <span>{d}</span>}
                {mood && <div className="cal-mood-emoji">{mood}</div>}
                {appts.slice(0,1).map((a,j) => <div className="cal-appt" key={j}>{a}</div>)}
                {appts.length > 1 && <div className="cal-appt">+{appts.length-1} more</div>}
              </div>
            );
          })}
        </div>
        {selected && (
          <div className="appt-form">
            <h3>Add for {dateKey(selected)}</h3>
            <div className="appt-row">
              <div className="field"><input type="text" placeholder="Appointment…" value={newAppt} onChange={e=>setNewAppt(e.target.value)} onKeyDown={e=>e.key==='Enter'&&addAppt()} /></div>
              <div style={{display:'flex', alignItems:'flex-end'}}><button className="btn btn-primary btn-sm" style={{width:'auto'}} onClick={addAppt}>Add</button></div>
            </div>
            {(appointments[dateKey(selected)]||[]).map((a,i) => (
              <div key={i} style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0.4rem 0', borderBottom:'1px solid var(--border)', fontSize:'0.88rem'}}>
                <span>{a}</span>
                <button className="btn btn-ghost btn-sm" style={{padding:'0.2rem 0.5rem'}} onClick={() => removeAppt(selected, i)}>✕</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── SETTINGS ──────────────────────────────────────────────────────────────────
function Settings({ navigate }) {
  const current = getCurrentUser() || {};
  const [form, setForm] = useState({ name:current.name||'', email:current.email||'', children:current.children||'', spouse:current.spouse||'', caretaker:current.caretaker||'', location:current.location||'' });
  const [saved, setSaved] = useState(false);
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const save = () => {
    const updated = { ...current, ...form };
    setCurrentUser(updated);
    saveUsers(getUsers().map(u => u.email===current.email ? updated : u));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="page">
      <div className="card">
        <button className="back-btn" onClick={() => navigate('#/dashboard')}>← Dashboard</button>
        <h2>Settings</h2>
        <p className="subtitle">Update your personal info</p>
        {[['name','Name','Your full name'],['email','Email','your@email.com'],['children','Children','Names or N/A'],['spouse','Spouse / Partner','Name or N/A'],['caretaker','Caretaker','Name or N/A'],['location','Location','Your city']].map(([k,l,ph]) => (
          <div className="field" key={k}><label>{l}</label><input type="text" placeholder={ph} value={form[k]} onChange={set(k)} /></div>
        ))}
        <button className="btn btn-primary" onClick={save} style={{marginTop:'0.5rem'}}>
          {saved ? '✅ Saved!' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}

// ── APP SHELL ─────────────────────────────────────────────────────────────────
export default function App() {
  const { route, navigate } = useRoute();
  const [hour, setHour] = useState(new Date().getHours());

  useEffect(() => {
    const interval = setInterval(() => setHour(new Date().getHours()), 60000);
    return () => clearInterval(interval);
  }, []);

  const isDay = hour >= 6 && hour < 18;
  const props = { navigate };

  let page;
  if (route === '#/login') page = <Login {...props} />;
  else if (route === '#/dashboard') page = <Dashboard {...props} />;
  else if (route === '#/reminder') page = <Reminder {...props} />;
  else if (route === '#/healthlog') page = <HealthLog {...props} />;
  else if (route === '#/calendar') page = <CalendarPage {...props} />;
  else if (route === '#/settings') page = <Settings {...props} />;
  else page = <CreateAccount {...props} />;

  return (
    <>
      <style>{css}</style>
      <div className={isDay ? 'day-bg' : 'night-bg'}>{page}</div>
    </>
  );
}