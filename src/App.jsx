import React, { useState, useEffect, useRef } from 'react';

/* ─────────────────────────── STYLES ─────────────────────────── */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;1,9..40,400&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --ink:    #0d0f1a;
  --white:  #ffffff;
  --muted:  #6b7280;
  --border: #e8eaf2;
  --accent: #3b5bdb;
  --accent2:#f03e3e;
  --accent3:#0ca678;
  --accent4:#e67700;
  --surface:#f7f8fc;
  --sidebar:#0d0f1a;
  --radius: 16px;
}

body { font-family: 'DM Sans', sans-serif; background: var(--surface); color: var(--ink); }

/* ── SETUP ── */
.setup-wrap {
  min-height: 100vh; display: flex; align-items: center; justify-content: center;
  background: var(--ink);
  background-image: radial-gradient(ellipse at 20% 50%, rgba(59,91,219,.35) 0%, transparent 60%),
                    radial-gradient(ellipse at 80% 20%, rgba(240,62,62,.2) 0%, transparent 50%);
}
.setup-card {
  background: var(--white); border-radius: 24px;
  padding: 48px 44px; width: 100%; max-width: 460px;
  box-shadow: 0 40px 80px rgba(0,0,0,.4);
  animation: slideUp .5s cubic-bezier(.16,1,.3,1);
}
@keyframes slideUp {
  from { opacity:0; transform: translateY(30px); }
  to   { opacity:1; transform: translateY(0); }
}
.setup-card h1 { font-family:'Sora',sans-serif; font-size:28px; font-weight:800; color:var(--ink); margin-bottom:6px; }
.setup-card p  { color:var(--muted); margin-bottom:28px; font-size:15px; }
.field-label { font-size:13px; font-weight:600; color:var(--ink); margin-bottom:6px; display:block; letter-spacing:.04em; text-transform:uppercase; }
.setup-input {
  width:100%; padding:13px 16px; border:2px solid var(--border); border-radius:12px;
  font-size:15px; font-family:inherit; color:var(--ink); background:var(--surface);
  outline:none; transition:border .2s;
}
.setup-input:focus { border-color:var(--accent); }
.field-group { margin-bottom:20px; }
.subject-row { display:flex; gap:10px; }
.add-btn {
  background:var(--accent); color:#fff; border:none; border-radius:12px;
  padding:0 20px; font-size:15px; font-weight:700; cursor:pointer;
  font-family:inherit; white-space:nowrap; transition:background .2s;
}
.add-btn:hover { background:#2f4cc2; }
.chips { display:flex; flex-wrap:wrap; gap:8px; min-height:28px; margin-top:12px; }
.chip {
  display:inline-flex; align-items:center; gap:6px;
  background:#eef1ff; color:var(--accent); padding:6px 14px;
  border-radius:30px; font-size:13px; font-weight:600;
}
.chip-del { cursor:pointer; opacity:.6; font-size:16px; line-height:1; }
.chip-del:hover { opacity:1; }
.start-btn {
  width:100%; padding:15px; margin-top:28px; border:none; border-radius:14px;
  background:var(--ink); color:#fff; font-size:16px; font-weight:700;
  font-family:'Sora',sans-serif; cursor:pointer; transition:transform .15s, background .2s;
}
.start-btn:hover { background:#1e2235; transform:scale(1.01); }
.start-btn:disabled { opacity:.4; cursor:not-allowed; transform:none; }

/* ── DASHBOARD SHELL ── */
.shell { display:flex; height:100vh; overflow:hidden; }

/* SIDEBAR */
.sidebar {
  width:260px; flex-shrink:0; background:var(--sidebar); color:#fff;
  display:flex; flex-direction:column; padding:32px 16px 24px; gap:4px;
  overflow-y:auto;
}
.sidebar-brand {
  font-family:'Sora',sans-serif; font-size:18px; font-weight:800;
  letter-spacing:-.02em; padding:0 12px 28px; color:#fff; line-height:1.3;
}
.sidebar-brand span { display:block; color:rgba(255,255,255,.4); font-size:12px; font-weight:500; margin-top:2px; letter-spacing:.06em; text-transform:uppercase; }
.nav-item {
  display:flex; align-items:center; gap:12px; padding:13px 16px;
  border-radius:12px; cursor:pointer; color:rgba(255,255,255,.55);
  font-size:14px; font-weight:500; transition:all .2s; user-select:none;
}
.nav-item:hover { background:rgba(255,255,255,.07); color:#fff; }
.nav-item.active { background:var(--accent); color:#fff; font-weight:600; box-shadow:0 6px 20px rgba(59,91,219,.45); }
.nav-icon { font-size:18px; width:22px; text-align:center; }
.sidebar-spacer { flex:1; }
.sidebar-user {
  display:flex; align-items:center; gap:12px; padding:14px 16px;
  border-radius:12px; background:rgba(255,255,255,.06);
}
.avatar {
  width:38px; height:38px; border-radius:50%; background:var(--accent);
  display:flex; align-items:center; justify-content:center;
  font-family:'Sora',sans-serif; font-weight:700; font-size:15px; color:#fff; flex-shrink:0;
}
.user-meta { overflow:hidden; }
.user-name { font-size:14px; font-weight:600; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.user-role { font-size:12px; color:rgba(255,255,255,.4); }

/* MAIN */
.main { flex:1; overflow-y:auto; display:flex; flex-direction:column; }
.top-bar {
  padding:24px 36px 0; display:flex; align-items:center;
  justify-content:space-between; flex-shrink:0;
}
.page-title { font-family:'Sora',sans-serif; font-size:26px; font-weight:800; color:var(--ink); }
.page-sub   { font-size:14px; color:var(--muted); margin-top:3px; }
.top-actions { display:flex; align-items:center; gap:12px; }
.icon-btn {
  width:42px; height:42px; border:2px solid var(--border); border-radius:12px;
  background:var(--white); display:flex; align-items:center; justify-content:center;
  cursor:pointer; font-size:18px; transition:border-color .2s;
}
.icon-btn:hover { border-color:var(--accent); }
.content { padding:28px 36px 36px; flex:1; }

/* ── DASHBOARD TAB ── */
.stats-row { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; margin-bottom:24px; }
.stat-card {
  background:var(--white); border-radius:var(--radius); padding:22px 20px;
  border:1px solid var(--border);
  display:flex; align-items:center; gap:16px;
  transition:transform .2s, box-shadow .2s;
}
.stat-card:hover { transform:translateY(-2px); box-shadow:0 8px 24px rgba(0,0,0,.08); }
.stat-icon {
  width:48px; height:48px; border-radius:14px;
  display:flex; align-items:center; justify-content:center;
  font-size:22px; flex-shrink:0;
}
.stat-num  { font-family:'Sora',sans-serif; font-size:26px; font-weight:800; color:var(--ink); line-height:1; }
.stat-lbl  { font-size:13px; color:var(--muted); margin-top:3px; }

.two-col { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
.card {
  background:var(--white); border-radius:var(--radius); border:1px solid var(--border);
  padding:24px;
}
.card-title {
  font-family:'Sora',sans-serif; font-size:16px; font-weight:700;
  color:var(--ink); margin-bottom:18px;
  display:flex; align-items:center; justify-content:space-between;
}
.card-title .badge {
  background:#eef1ff; color:var(--accent); border-radius:30px;
  padding:4px 12px; font-size:12px; font-family:'DM Sans',sans-serif; font-weight:600;
}

/* Progress bars */
.subject-row2 { margin-bottom:16px; }
.subject-info { display:flex; justify-content:space-between; margin-bottom:7px; font-size:14px; font-weight:500; color:var(--ink); }
.subject-info span:last-child { color:var(--muted); font-size:13px; }
.bar-bg   { width:100%; height:8px; background:var(--border); border-radius:10px; overflow:hidden; }
.bar-fill { height:100%; border-radius:10px; transition:width .8s cubic-bezier(.16,1,.3,1); }

/* Activity list */
.activity-item {
  display:flex; align-items:flex-start; gap:12px; padding:12px 0;
  border-bottom:1px solid var(--border);
}
.activity-item:last-child { border-bottom:none; }
.act-dot { width:10px; height:10px; border-radius:50%; flex-shrink:0; margin-top:5px; }
.act-text { font-size:14px; color:var(--ink); line-height:1.4; }
.act-time { font-size:12px; color:var(--muted); margin-top:2px; }

/* ── COURSES TAB ── */
.courses-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:24px; }
.primary-btn {
  background:var(--accent); color:#fff; border:none; border-radius:12px;
  padding:12px 22px; font-size:14px; font-weight:600; font-family:inherit;
  cursor:pointer; transition:background .2s; display:flex; align-items:center; gap:8px;
}
.primary-btn:hover { background:#2f4cc2; }
.courses-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); gap:18px; }
.course-card2 {
  background:var(--white); border-radius:var(--radius); border:1px solid var(--border);
  overflow:hidden; transition:transform .2s, box-shadow .2s;
}
.course-card2:hover { transform:translateY(-3px); box-shadow:0 12px 32px rgba(0,0,0,.1); }
.course-header2 {
  padding:22px 22px 16px; display:flex; align-items:flex-start; justify-content:space-between;
}
.course-icon { width:46px; height:46px; border-radius:14px; display:flex; align-items:center; justify-content:center; font-size:22px; }
.course-menu { cursor:pointer; font-size:20px; color:var(--muted); padding:4px; }
.course-name { font-family:'Sora',sans-serif; font-size:17px; font-weight:700; color:var(--ink); padding:0 22px 6px; }
.course-meta { padding:0 22px 16px; font-size:13px; color:var(--muted); display:flex; gap:14px; }
.course-footer { padding:14px 22px 20px; border-top:1px solid var(--border); }
.course-footer .bar-bg { margin:10px 0 6px; }
.course-footer .pct { font-size:12px; color:var(--muted); text-align:right; }
.course-actions { display:flex; gap:8px; margin-top:14px; }
.btn-sm {
  flex:1; padding:9px; border-radius:10px; font-size:13px; font-weight:600;
  font-family:inherit; cursor:pointer; transition:all .2s; border:2px solid var(--border);
  background:transparent; color:var(--ink);
}
.btn-sm:hover { border-color:var(--accent); color:var(--accent); }
.btn-sm.danger:hover { border-color:var(--accent2); color:var(--accent2); }
.btn-sm.primary { background:var(--accent); color:#fff; border-color:var(--accent); }
.btn-sm.primary:hover { background:#2f4cc2; border-color:#2f4cc2; }

/* ── SCHEDULE TAB ── */
.schedule-toolbar { display:flex; gap:10px; margin-bottom:20px; align-items:center; flex-wrap:wrap; }
.week-label { font-family:'Sora',sans-serif; font-weight:700; font-size:18px; flex:1; }
.week-nav { display:flex; gap:6px; }
.week-nav button {
  width:36px; height:36px; border-radius:10px; border:2px solid var(--border);
  background:var(--white); cursor:pointer; font-size:16px; transition:border-color .2s;
}
.week-nav button:hover { border-color:var(--accent); }
.timetable { background:var(--white); border-radius:var(--radius); border:1px solid var(--border); overflow:auto; }
.tt-head { display:grid; grid-template-columns: 70px repeat(7,1fr); border-bottom:2px solid var(--border); }
.tt-head-cell {
  padding:14px 10px; text-align:center; font-size:13px; font-weight:700;
  color:var(--muted); letter-spacing:.03em;
}
.tt-head-cell.today { color:var(--accent); }
.tt-head-num { display:block; font-size:20px; font-weight:800; color:var(--ink); font-family:'Sora',sans-serif; }
.tt-head-num.today { background:var(--accent); color:#fff; border-radius:50%; width:34px; height:34px; line-height:34px; margin:0 auto; }
.tt-body { }
.tt-row { display:grid; grid-template-columns:70px repeat(7,1fr); border-bottom:1px solid var(--border); min-height:60px; }
.tt-row:last-child { border-bottom:none; }
.tt-time { padding:8px 10px; font-size:12px; color:var(--muted); font-weight:600; text-align:right; border-right:1px solid var(--border); display:flex; align-items:center; justify-content:flex-end; }
.tt-cell { border-right:1px solid var(--border); padding:4px; position:relative; }
.tt-cell:last-child { border-right:none; }
.tt-event {
  border-radius:8px; padding:5px 8px; font-size:12px; font-weight:600;
  cursor:pointer; transition:opacity .2s; height:100%;
}
.tt-event:hover { opacity:.85; }
.tt-event .ev-name { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.tt-event .ev-time { font-size:10px; opacity:.75; margin-top:1px; }
.add-event-btn {
  position:absolute; inset:0; display:flex; align-items:center; justify-content:center;
  font-size:20px; color:var(--border); cursor:pointer;
}
.add-event-btn:hover { color:var(--accent); background:rgba(59,91,219,.05); border-radius:8px; }

/* ── GRADES TAB ── */
.grades-summary { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; margin-bottom:24px; }
.gpa-card {
  background:var(--white); border-radius:var(--radius); border:1px solid var(--border);
  padding:22px; text-align:center;
}
.gpa-num { font-family:'Sora',sans-serif; font-size:40px; font-weight:800; line-height:1; }
.gpa-lbl { font-size:13px; color:var(--muted); margin-top:6px; }
.grade-table-wrap { background:var(--white); border-radius:var(--radius); border:1px solid var(--border); overflow:hidden; }
.grade-table { width:100%; border-collapse:collapse; }
.grade-table th {
  padding:14px 20px; text-align:left; font-size:12px; font-weight:700;
  color:var(--muted); text-transform:uppercase; letter-spacing:.06em;
  border-bottom:2px solid var(--border); background:var(--surface);
}
.grade-table td { padding:16px 20px; font-size:14px; border-bottom:1px solid var(--border); }
.grade-table tr:last-child td { border-bottom:none; }
.grade-table tr:hover td { background:var(--surface); }
.grade-pill {
  display:inline-block; padding:4px 14px; border-radius:30px;
  font-weight:700; font-size:13px; font-family:'Sora',sans-serif;
}
.grade-A { background:#d3f9d8; color:#1c7c40; }
.grade-B { background:#d0ebff; color:#1864ab; }
.grade-C { background:#fff3bf; color:#835f00; }
.grade-D { background:#ffe3e3; color:#c92a2a; }
.edit-grade-btn {
  background:none; border:none; cursor:pointer; color:var(--muted);
  font-size:15px; padding:4px; border-radius:6px; transition:color .2s;
}
.edit-grade-btn:hover { color:var(--accent); }

/* ── MODAL ── */
.modal-backdrop {
  position:fixed; inset:0; background:rgba(0,0,0,.5);
  display:flex; align-items:center; justify-content:center; z-index:1000;
  animation:fadeIn .2s;
}
@keyframes fadeIn { from{opacity:0} to{opacity:1} }
.modal {
  background:var(--white); border-radius:20px; padding:32px; width:100%;
  max-width:420px; box-shadow:0 30px 60px rgba(0,0,0,.3);
  animation:slideUp .3s cubic-bezier(.16,1,.3,1);
}
.modal h3 { font-family:'Sora',sans-serif; font-size:20px; font-weight:800; margin-bottom:20px; }
.modal-field { margin-bottom:16px; }
.modal-actions { display:flex; gap:10px; margin-top:24px; }
.modal-actions .btn-sm { padding:12px; }
.color-row { display:flex; gap:10px; margin-top:8px; flex-wrap:wrap; }
.color-swatch {
  width:30px; height:30px; border-radius:8px; cursor:pointer;
  border:3px solid transparent; transition:transform .15s;
}
.color-swatch:hover { transform:scale(1.1); }
.color-swatch.selected { border-color:var(--ink); }

/* SCROLLBAR */
::-webkit-scrollbar { width:6px; height:6px; }
::-webkit-scrollbar-track { background:transparent; }
::-webkit-scrollbar-thumb { background:#d1d5db; border-radius:10px; }
`;

/* ─────────────── HELPERS ─────────────── */
const COLORS = [
  { bg:'#eef1ff', text:'#3b5bdb', bar:'#3b5bdb' },
  { bg:'#ffe3e3', text:'#c92a2a', bar:'#f03e3e' },
  { bg:'#d3f9d8', text:'#1c7c40', bar:'#0ca678' },
  { bg:'#fff3bf', text:'#835f00', bar:'#e67700' },
  { bg:'#f3d9fa', text:'#7048a8', bar:'#9c36b5' },
  { bg:'#d0ebff', text:'#1864ab', bar:'#1c7cd6' },
];
const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const HOURS = ['8 AM','9 AM','10 AM','11 AM','12 PM','1 PM','2 PM','3 PM','4 PM','5 PM'];

const gradeToLetter = (score) => {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
};

const now = new Date();
const todayIdx = (now.getDay() + 6) % 7; // Mon=0

/* ─────────────── COMPONENT ─────────────── */
export default function App() {
  /* SETUP */
  const [configured, setConfigured] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [subjectInput, setSubjectInput] = useState('');

  /* COURSES: { id, name, color, progress, notes } */
  const [courses, setCourses] = useState([]);
  const colRef = useRef(0);

  /* GRADES: { courseId, scores: [num] } */
  const [grades, setGrades] = useState({});

  /* SCHEDULE events: { id, courseId, day (0-6), hour (0-9), duration } */
  const [events, setEvents] = useState([]);

  /* UI */
  const [tab, setTab] = useState('Dashboard');
  const [modal, setModal] = useState(null); // null | 'add-course' | 'edit-progress' | 'add-event' | 'edit-grade' | 'edit-course'
  const [modalData, setModalData] = useState({});
  const [weekOffset, setWeekOffset] = useState(0);

  /* ACTIVITY LOG */
  const [activity, setActivity] = useState([]);

  const logActivity = (text, color) => {
    const time = new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' });
    setActivity(prev => [{ text, time, color }, ...prev].slice(0, 8));
  };

  /* ── SETUP ── */
  const addSubject = () => {
    const name = subjectInput.trim();
    if (!name) return;
    const color = COLORS[colRef.current % COLORS.length];
    colRef.current++;
    setCourses(prev => [...prev, { id: Date.now(), name, color, progress: 0, notes: '' }]);
    setSubjectInput('');
  };

  const removeSetupSubject = (id) => setCourses(prev => prev.filter(c => c.id !== id));

  const handleStart = () => {
    if (!studentName.trim() || courses.length === 0) {
      alert('Please enter your name and at least one subject.');
      return;
    }
    // init grades
    const g = {};
    courses.forEach(c => { g[c.id] = []; });
    setGrades(g);
    logActivity('Dashboard opened — good luck! 🎉', '#3b5bdb');
    setConfigured(true);
  };

  /* ── COURSES ── */
  const openAddCourse = () => { setModal('add-course'); setModalData({ name:'', colorIdx:0 }); };

  const saveNewCourse = () => {
    if (!modalData.name.trim()) return;
    const color = COLORS[modalData.colorIdx];
    const id = Date.now();
    setCourses(prev => [...prev, { id, name: modalData.name.trim(), color, progress: 0, notes: '' }]);
    setGrades(prev => ({ ...prev, [id]: [] }));
    logActivity(`Added course: ${modalData.name}`, color.bar);
    setModal(null);
  };

  const openEditProgress = (course) => {
    setModal('edit-progress');
    setModalData({ course, progress: course.progress });
  };

  const saveProgress = () => {
    const p = Math.min(100, Math.max(0, Number(modalData.progress)));
    setCourses(prev => prev.map(c => c.id === modalData.course.id ? { ...c, progress: p } : c));
    logActivity(`Progress updated: ${modalData.course.name} → ${p}%`, modalData.course.color.bar);
    setModal(null);
  };

  const deleteCourse = (id) => {
    const c = courses.find(x => x.id === id);
    setCourses(prev => prev.filter(x => x.id !== id));
    setGrades(prev => { const g = { ...prev }; delete g[id]; return g; });
    setEvents(prev => prev.filter(e => e.courseId !== id));
    if (c) logActivity(`Removed course: ${c.name}`, '#f03e3e');
  };

  /* ── GRADES ── */
  const openEditGrade = (courseId) => {
    setModal('edit-grade');
    setModalData({ courseId, newScore: '' });
  };

  const addGrade = () => {
    const s = Number(modalData.newScore);
    if (isNaN(s) || s < 0 || s > 100) { alert('Enter a score between 0 and 100.'); return; }
    setGrades(prev => ({ ...prev, [modalData.courseId]: [...(prev[modalData.courseId] || []), s] }));
    const c = courses.find(x => x.id === modalData.courseId);
    logActivity(`Score added for ${c?.name}: ${s}`, c?.color.bar || '#3b5bdb');
    setModal(null);
  };

  const avg = (arr) => arr.length === 0 ? null : Math.round(arr.reduce((a, b) => a + b, 0) / arr.length);

  const overallGPA = () => {
    const avgs = courses.map(c => avg(grades[c.id] || [])).filter(x => x !== null);
    if (!avgs.length) return null;
    return (avgs.reduce((a, b) => a + b, 0) / avgs.length).toFixed(1);
  };

  /* ── SCHEDULE ── */
  const openAddEvent = (day, hour) => {
    setModal('add-event');
    setModalData({ day, hour, courseId: courses[0]?.id, duration: 1 });
  };

  const saveEvent = () => {
    if (!modalData.courseId) return;
    const id = Date.now();
    setEvents(prev => [...prev, { id, ...modalData }]);
    const c = courses.find(x => x.id === modalData.courseId);
    logActivity(`Scheduled ${c?.name} on ${DAYS[modalData.day]}`, c?.color.bar || '#3b5bdb');
    setModal(null);
  };

  const deleteEvent = (id) => setEvents(prev => prev.filter(e => e.id !== id));

  const getEvent = (day, hour) => events.find(e => e.day === day && e.hour === hour);

  /* ── WEEK HEADER DATES ── */
  const weekDates = DAYS.map((_, i) => {
    const d = new Date(now);
    const diff = i - todayIdx + weekOffset * 7;
    d.setDate(d.getDate() + diff);
    return d.getDate();
  });

  /* ─────────────── SETUP SCREEN ─────────────── */
  if (!configured) {
    return (
      <>
        <style>{css}</style>
        <div className="setup-wrap">
          <div className="setup-card">
            <h1>Student Dashboard</h1>
            <p>Set up your profile to get started.</p>

            <div className="field-group">
              <label className="field-label">Your Name</label>
              <input className="setup-input" placeholder="e.g. Alex Johnson"
                value={studentName} onChange={e => setStudentName(e.target.value)} />
            </div>

            <div className="field-group">
              <label className="field-label">Add Subjects</label>
              <div className="subject-row">
                <input className="setup-input" placeholder="e.g. Mathematics"
                  value={subjectInput}
                  onChange={e => setSubjectInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && addSubject()} />
                <button className="add-btn" onClick={addSubject}>Add</button>
              </div>
              <div className="chips">
                {courses.map(c => (
                  <span key={c.id} className="chip" style={{ background: c.color.bg, color: c.color.text }}>
                    {c.name}
                    <span className="chip-del" onClick={() => removeSetupSubject(c.id)}>×</span>
                  </span>
                ))}
              </div>
            </div>

            <button className="start-btn" onClick={handleStart}
              disabled={!studentName.trim() || courses.length === 0}>
              Open Dashboard →
            </button>
          </div>
        </div>
      </>
    );
  }

  /* ─────────────── DASHBOARD ─────────────── */
  const totalProgress = courses.length
    ? Math.round(courses.reduce((a, c) => a + c.progress, 0) / courses.length)
    : 0;

  const gpa = overallGPA();

  return (
    <>
      <style>{css}</style>
      <div className="shell">

        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-brand">
            Student Dashboard
            <span>Learning Portal</span>
          </div>

          {[
            { id:'Dashboard', icon:'🏠', label:'Dashboard' },
            { id:'Courses',   icon:'📚', label:'Courses' },
            { id:'Schedule',  icon:'📅', label:'Schedule' },
            { id:'Grades',    icon:'📊', label:'Grades' },
          ].map(n => (
            <div key={n.id} className={`nav-item ${tab === n.id ? 'active' : ''}`}
              onClick={() => setTab(n.id)}>
              <span className="nav-icon">{n.icon}</span>{n.label}
            </div>
          ))}

          <div className="sidebar-spacer" />

          <div className="sidebar-user">
            <div className="avatar">{studentName[0].toUpperCase()}</div>
            <div className="user-meta">
              <div className="user-name">{studentName}</div>
              <div className="user-role">Student</div>
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <main className="main">
          <div className="top-bar">
            <div>
              <div className="page-title">{tab}</div>
              <div className="page-sub">
                {tab === 'Dashboard' && `${now.toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric' })}`}
                {tab === 'Courses'   && `${courses.length} subject${courses.length !== 1 ? 's' : ''} enrolled`}
                {tab === 'Schedule'  && 'Weekly timetable'}
                {tab === 'Grades'    && `Overall average: ${gpa ? gpa + '%' : 'No grades yet'}`}
              </div>
            </div>
            <div className="top-actions">
              {tab === 'Courses'  && <button className="primary-btn" onClick={openAddCourse}>＋ Add Course</button>}
              {tab === 'Grades'   && courses.length > 0 && <button className="primary-btn" onClick={() => openEditGrade(courses[0].id)}>＋ Add Score</button>}
            </div>
          </div>

          <div className="content">

            {/* ════ DASHBOARD ════ */}
            {tab === 'Dashboard' && (
              <>
                <div className="stats-row">
                  <div className="stat-card">
                    <div className="stat-icon" style={{ background:'#eef1ff' }}>📚</div>
                    <div>
                      <div className="stat-num">{courses.length}</div>
                      <div className="stat-lbl">Subjects</div>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon" style={{ background:'#d3f9d8' }}>📈</div>
                    <div>
                      <div className="stat-num">{totalProgress}%</div>
                      <div className="stat-lbl">Avg Progress</div>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon" style={{ background:'#fff3bf' }}>🏆</div>
                    <div>
                      <div className="stat-num">{gpa ?? '—'}</div>
                      <div className="stat-lbl">Avg Score</div>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon" style={{ background:'#ffe3e3' }}>📅</div>
                    <div>
                      <div className="stat-num">{events.length}</div>
                      <div className="stat-lbl">Sessions</div>
                    </div>
                  </div>
                </div>

                <div className="two-col">
                  <div className="card">
                    <div className="card-title">
                      Course Progress
                      <span className="badge">{courses.length} subjects</span>
                    </div>
                    {courses.length === 0 && <p style={{ color:'var(--muted)', fontSize:14 }}>No subjects added yet.</p>}
                    {courses.map(c => (
                      <div key={c.id} className="subject-row2">
                        <div className="subject-info">
                          <span>{c.name}</span>
                          <span>{c.progress}%</span>
                        </div>
                        <div className="bar-bg">
                          <div className="bar-fill" style={{ width: `${c.progress}%`, background: c.color.bar }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="card">
                    <div className="card-title">Recent Activity</div>
                    {activity.length === 0 && <p style={{ color:'var(--muted)', fontSize:14 }}>No activity yet.</p>}
                    {activity.map((a, i) => (
                      <div key={i} className="activity-item">
                        <div className="act-dot" style={{ background: a.color }} />
                        <div>
                          <div className="act-text">{a.text}</div>
                          <div className="act-time">{a.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* ════ COURSES ════ */}
            {tab === 'Courses' && (
              <>
                {courses.length === 0 && (
                  <div style={{ textAlign:'center', padding:'60px 0', color:'var(--muted)' }}>
                    <div style={{ fontSize:48, marginBottom:12 }}>📚</div>
                    <p style={{ fontSize:16 }}>No courses yet. Click <strong>+ Add Course</strong> to begin.</p>
                  </div>
                )}
                <div className="courses-grid">
                  {courses.map((c, idx) => {
                    const gradeAvg = avg(grades[c.id] || []);
                    return (
                      <div key={c.id} className="course-card2">
                        <div className="course-header2">
                          <div className="course-icon" style={{ background: c.color.bg, fontSize:26 }}>
                            {['📘','📙','📗','📕','📓','📔'][idx % 6]}
                          </div>
                        </div>
                        <div className="course-name">{c.name}</div>
                        <div className="course-meta">
                          <span>📊 {gradeAvg !== null ? gradeAvg + '%' : 'No scores'}</span>
                          <span>📅 {events.filter(e => e.courseId === c.id).length} sessions</span>
                        </div>
                        <div className="course-footer">
                          <div style={{ display:'flex', justifyContent:'space-between', fontSize:13, color:'var(--muted)' }}>
                            <span>Progress</span>
                            <span>{c.progress}%</span>
                          </div>
                          <div className="bar-bg">
                            <div className="bar-fill" style={{ width:`${c.progress}%`, background:c.color.bar }} />
                          </div>
                          <div className="course-actions">
                            <button className="btn-sm primary" onClick={() => openEditProgress(c)}>Update Progress</button>
                            <button className="btn-sm" onClick={() => openEditGrade(c.id)}>Add Score</button>
                            <button className="btn-sm danger" onClick={() => deleteCourse(c.id)}>🗑</button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {/* ════ SCHEDULE ════ */}
            {tab === 'Schedule' && (
              <>
                <div className="schedule-toolbar">
                  <div className="week-label">
                    Week of {new Date(now.getTime() + weekOffset * 7 * 86400000)
                      .toLocaleDateString('en-US', { month:'long', day:'numeric' })}
                  </div>
                  <div className="week-nav">
                    <button onClick={() => setWeekOffset(w => w - 1)}>‹</button>
                    <button onClick={() => setWeekOffset(0)}>Today</button>
                    <button onClick={() => setWeekOffset(w => w + 1)}>›</button>
                  </div>
                </div>

                <div className="timetable">
                  <div className="tt-head">
                    <div className="tt-head-cell" />
                    {DAYS.map((d, i) => {
                      const isToday = i === todayIdx && weekOffset === 0;
                      return (
                        <div key={d} className={`tt-head-cell ${isToday ? 'today' : ''}`}>
                          {d}
                          <span className={`tt-head-num ${isToday ? 'today' : ''}`}>{weekDates[i]}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="tt-body">
                    {HOURS.map((hr, hi) => (
                      <div key={hr} className="tt-row">
                        <div className="tt-time">{hr}</div>
                        {DAYS.map((_, di) => {
                          const ev = getEvent(di, hi);
                          const course = ev ? courses.find(c => c.id === ev.courseId) : null;
                          return (
                            <div key={di} className="tt-cell">
                              {ev && course ? (
                                <div className="tt-event"
                                  style={{ background: course.color.bg, color: course.color.text }}
                                  onClick={() => deleteEvent(ev.id)}
                                  title="Click to remove">
                                  <span className="ev-name">{course.name}</span>
                                  <span className="ev-time">{hr} · tap to remove</span>
                                </div>
                              ) : courses.length > 0 ? (
                                <div className="add-event-btn" onClick={() => openAddEvent(di, hi)}>+</div>
                              ) : null}
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* ════ GRADES ════ */}
            {tab === 'Grades' && (
              <>
                <div className="grades-summary">
                  <div className="gpa-card">
                    <div className="gpa-num" style={{ color:'var(--accent)' }}>{gpa ?? '—'}</div>
                    <div className="gpa-lbl">Overall Average</div>
                  </div>
                  <div className="gpa-card">
                    <div className="gpa-num" style={{ color:'var(--accent3)' }}>
                      {courses.filter(c => (avg(grades[c.id] || [])) >= 70).length}
                    </div>
                    <div className="gpa-lbl">Passing Subjects</div>
                  </div>
                  <div className="gpa-card">
                    <div className="gpa-num" style={{ color:'var(--accent2)' }}>
                      {courses.filter(c => { const a = avg(grades[c.id] || []); return a !== null && a < 70; }).length}
                    </div>
                    <div className="gpa-lbl">Needs Attention</div>
                  </div>
                </div>

                <div className="grade-table-wrap">
                  <table className="grade-table">
                    <thead>
                      <tr>
                        <th>Subject</th>
                        <th>Scores</th>
                        <th>Average</th>
                        <th>Grade</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courses.length === 0 && (
                        <tr><td colSpan={5} style={{ textAlign:'center', color:'var(--muted)' }}>No subjects yet.</td></tr>
                      )}
                      {courses.map(c => {
                        const sc = grades[c.id] || [];
                        const a = avg(sc);
                        const letter = a !== null ? gradeToLetter(a) : '—';
                        return (
                          <tr key={c.id}>
                            <td>
                              <span style={{ display:'inline-flex', alignItems:'center', gap:8 }}>
                                <span style={{ width:10, height:10, borderRadius:'50%', background:c.color.bar, display:'inline-block' }} />
                                {c.name}
                              </span>
                            </td>
                            <td style={{ color:'var(--muted)', fontSize:13 }}>
                              {sc.length === 0 ? '—' : sc.join(', ')}
                            </td>
                            <td style={{ fontWeight:600 }}>{a !== null ? a + '%' : '—'}</td>
                            <td>
                              {a !== null
                                ? <span className={`grade-pill grade-${letter}`}>{letter}</span>
                                : <span style={{ color:'var(--muted)' }}>—</span>
                              }
                            </td>
                            <td>
                              <button className="edit-grade-btn" onClick={() => openEditGrade(c.id)}>＋ Score</button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </>
            )}

          </div>
        </main>
      </div>

      {/* ─── MODALS ─── */}
      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>

            {/* ADD COURSE */}
            {modal === 'add-course' && (
              <>
                <h3>Add New Course</h3>
                <div className="modal-field">
                  <label className="field-label">Subject Name</label>
                  <input className="setup-input" placeholder="e.g. Physics"
                    value={modalData.name}
                    onChange={e => setModalData(d => ({ ...d, name: e.target.value }))}
                    onKeyDown={e => e.key === 'Enter' && saveNewCourse()} />
                </div>
                <div className="modal-field">
                  <label className="field-label">Color</label>
                  <div className="color-row">
                    {COLORS.map((col, i) => (
                      <div key={i} className={`color-swatch ${modalData.colorIdx === i ? 'selected' : ''}`}
                        style={{ background: col.bar }}
                        onClick={() => setModalData(d => ({ ...d, colorIdx: i }))} />
                    ))}
                  </div>
                </div>
                <div className="modal-actions">
                  <button className="btn-sm primary" onClick={saveNewCourse}>Add Course</button>
                  <button className="btn-sm" onClick={() => setModal(null)}>Cancel</button>
                </div>
              </>
            )}

            {/* EDIT PROGRESS */}
            {modal === 'edit-progress' && (
              <>
                <h3>Update Progress</h3>
                <p style={{ color:'var(--muted)', fontSize:14, marginBottom:20 }}>{modalData.course?.name}</p>
                <div className="modal-field">
                  <label className="field-label">Progress ({modalData.progress}%)</label>
                  <input type="range" min={0} max={100} value={modalData.progress}
                    style={{ width:'100%', accentColor:'var(--accent)' }}
                    onChange={e => setModalData(d => ({ ...d, progress: Number(e.target.value) }))} />
                  <div className="bar-bg" style={{ marginTop:10 }}>
                    <div className="bar-fill" style={{ width:`${modalData.progress}%`, background: modalData.course?.color.bar }} />
                  </div>
                </div>
                <div className="modal-actions">
                  <button className="btn-sm primary" onClick={saveProgress}>Save</button>
                  <button className="btn-sm" onClick={() => setModal(null)}>Cancel</button>
                </div>
              </>
            )}

            {/* ADD SCORE */}
            {modal === 'edit-grade' && (
              <>
                <h3>Add Score</h3>
                <div className="modal-field">
                  <label className="field-label">Subject</label>
                  <select className="setup-input"
                    value={modalData.courseId}
                    onChange={e => setModalData(d => ({ ...d, courseId: Number(e.target.value) }))}>
                    {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="modal-field">
                  <label className="field-label">Score (0 – 100)</label>
                  <input className="setup-input" type="number" min={0} max={100} placeholder="e.g. 85"
                    value={modalData.newScore}
                    onChange={e => setModalData(d => ({ ...d, newScore: e.target.value }))}
                    onKeyDown={e => e.key === 'Enter' && addGrade()} />
                </div>
                <div className="modal-actions">
                  <button className="btn-sm primary" onClick={addGrade}>Add Score</button>
                  <button className="btn-sm" onClick={() => setModal(null)}>Cancel</button>
                </div>
              </>
            )}

            {/* ADD EVENT */}
            {modal === 'add-event' && (
              <>
                <h3>Schedule Session</h3>
                <div className="modal-field">
                  <label className="field-label">Day & Time</label>
                  <p style={{ fontSize:14, color:'var(--muted)' }}>{DAYS[modalData.day]}, {HOURS[modalData.hour]}</p>
                </div>
                <div className="modal-field">
                  <label className="field-label">Subject</label>
                  <select className="setup-input"
                    value={modalData.courseId}
                    onChange={e => setModalData(d => ({ ...d, courseId: Number(e.target.value) }))}>
                    {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="modal-actions">
                  <button className="btn-sm primary" onClick={saveEvent}>Add to Schedule</button>
                  <button className="btn-sm" onClick={() => setModal(null)}>Cancel</button>
                </div>
              </>
            )}

          </div>
        </div>
      )}
    </>
  );
}