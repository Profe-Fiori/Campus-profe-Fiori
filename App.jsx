import React, { useState, useEffect } from "react";

// Prototipo single-file React (Campus Virtual del Profe Fiori)
// Copiar este archivo dentro de un proyecto React (Vite o Create React App).
// Para probar rápido: crear un proyecto con `npm create vite@latest myapp -- --template react`
// y reemplazar src/App.jsx por este archivo, luego `npm install` y `npm run dev`.

export default function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("landing");
  const [users, setUsers] = useState(() => JSON.parse(localStorage.getItem("cv_users")) || []);
  const [pendingApprovals, setPendingApprovals] = useState([]);
  const [exams, setExams] = useState(() => JSON.parse(localStorage.getItem("cv_exams")) || []);
  const [records, setRecords] = useState(() => JSON.parse(localStorage.getItem("cv_records")) || []);

  useEffect(() => {
    localStorage.setItem("cv_users", JSON.stringify(users));
    setPendingApprovals(users.filter(u => !u.approved && u.role === "student"));
  }, [users]);
  useEffect(() => localStorage.setItem("cv_exams", JSON.stringify(exams)), [exams]);
  useEffect(() => localStorage.setItem("cv_records", JSON.stringify(records)), [records]);

  useEffect(() => {
    if (!users.find(u => u.role === "teacher")) {
      const t = { id: "t_profefiori", name: "Profesor Nicolás Fiori", username: "profefiori", pass: "profefiori", role: "teacher", approved: true };
      setUsers(prev => [t, ...prev]);
    }
  }, []);

  function registerStudent({ name, username, password, course }) {
    if (users.find(u => u.username === username)) return alert('El nombre de usuario ya existe');
    const newU = { id: 'u_' + Date.now(), name, username, pass: password, role: 'student', course, approved: false };
    setUsers(prev => [...prev, newU]);
    alert('Registro enviado. El profesor validará tu cuenta.');
    setView('landing');
  }

  function login(username, password) {
    const u = users.find(x => x.username === username && x.pass === password);
    if (!u) return alert('Usuario o contraseña incorrectos');
    if (u.role === 'student' && !u.approved) return alert('Tu cuenta aún no fue aprobada por el profesor');
    setUser(u);
    setView(u.role === 'teacher' ? 'teacher_dashboard' : 'student_dashboard');
  }

  function logout() { setUser(null); setView('landing'); }

  function approveUser(userId) { setUsers(prev => prev.map(u => u.id === userId ? { ...u, approved: true } : u)); }
  function rejectUser(userId) { setUsers(prev => prev.filter(u => u.id !== userId)); }

  function createExam(exam) { setExams(prev => [{ ...exam, id: 'e_' + Date.now() }, ...prev]); }

  function submitExam(examId, answers) {
    const exam = exams.find(e => e.id === examId);
    let score = 0; let total = exam.items.length;
    exam.items.forEach((it, idx) => {
      if (it.type === 'mcq' || it.type === 'tf') {
        if (String(it.correct).trim().toLowerCase() === String(answers[idx]).trim().toLowerCase()) score++;
      } else {
        if (it.type === 'short' && it.correct) {
          if (String(it.correct).trim().toLowerCase() === String(answers[idx] || '').trim().toLowerCase()) score++;
        }
      }
    });
    const rec = { id: 'r_' + Date.now(), examId, studentId: user.id, studentName: user.name, course: user.course, answers, score, total, date: new Date().toISOString(), graded: true };
    setRecords(prev => [rec, ...prev]);
    alert(`Examen enviado. Puntaje: ${score}/${total}`);
  }

  return (
    <div style={{ minHeight: '100vh', fontFamily: 'system-ui, Arial, sans-serif', background: 'linear-gradient(180deg,#083663,#155a84)', color: 'white', padding: 20 }}>
      <div style={{ maxWidth: 1000, margin: '0 auto', background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: 20 }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#083663', fontWeight: '700' }}>NF</div>
            <div>
              <h1 style={{ margin: 0, fontSize: 22 }}>Campus Virtual del Profesor Nicolás Fiori</h1>
              <p style={{ margin: 0, opacity: 0.9 }}>Ingresá con tu usuario y descubrí tus desafíos y evaluaciones.</p>
            </div>
          </div>
          <nav>
            {user ? (
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ fontSize: 14 }}>{user.name} • {user.role === 'teacher' ? 'Profesor' : 'Alumno'}</div>
                <button onClick={logout} style={{ padding: '8px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white' }}>Salir</button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => setView('login')} style={{ padding: '8px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white' }}>Ingresar</button>
                <button onClick={() => setView('register')} style={{ padding: '8px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'white' }}>Registrarse</button>
              </div>
            )}
          </nav>
        </header>

        <main>
          {view === 'landing' && (
            <div>
              <h2 style={{ fontSize: 18 }}>Bienvenido</h2>
              <p style={{ opacity: 0.9 }}>Seleccioná una acción para empezar.</p>
              <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                <div style={{ flex: 1, padding: 14, background: 'rgba(255,255,255,0.03)', borderRadius: 10 }}>
                  <h3 style={{ margin: 0 }}>Para alumn@s</h3>
                  <p style={{ marginTop: 6, opacity: 0.85 }}>Ingresá y completá los exámenes asignados por tu curso.</p>
                  <button onClick={() => setView('login')} style={{ marginTop: 8, padding: '8px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.08)', border: 'none', color: 'white' }}>Entrar</button>
                </div>
                <div style={{ flex: 1, padding: 14, background: 'rgba(255,255,255,0.03)', borderRadius: 10 }}>
                  <h3 style={{ margin: 0 }}>Para el profesor</h3>
                  <p style={{ marginTop: 6, opacity: 0.85 }}>Validá registros, creá exámenes y revisá resultados.</p>
                  <button onClick={() => setView('login')} style={{ marginTop: 8, padding: '8px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.08)', border: 'none', color: 'white' }}>Entrar</button>
                </div>
              </div>
            </div>
          )}

          {view === 'register' && (
            <RegisterForm onCancel={() => setView('landing')} onSubmit={registerStudent} />
          )}

          {view === 'login' && (
            <LoginForm onCancel={() => setView('landing')} onLogin={login} />
          )}

          {view === 'teacher_dashboard' && user && user.role === 'teacher' && (
            <TeacherPanel users={users} pending={pendingApprovals} approve={approveUser} reject={rejectUser} createExam={createExam} exams={exams} records={records} />
          )}

          {view === 'student_dashboard' && user && user.role === 'student' && (
            <StudentPanel user={user} exams={exams.filter(e => e.course === user.course)} submitExam={submitExam} records={records.filter(r => r.studentId === user.id)} />
          )}

        </main>
      </div>

      <footer style={{ marginTop: 16, textAlign: 'center', opacity: 0.8 }}>Prototipo — Datos guardados localmente. Para ponerlo online necesitás un backend y hospedaje.</footer>
    </div>
  );
}

function LoginForm({ onCancel, onLogin }) {
  const [u, setU] = useState(''); const [p, setP] = useState('');
  return (
    <div style={{ padding: 12, background: 'rgba(255,255,255,0.02)', borderRadius: 8, maxWidth: 420 }}>
      <h3 style={{ marginTop: 0 }}>Iniciar sesión</h3>
      <input value={u} onChange={e => setU(e.target.value)} placeholder="Usuario" style={{ width: '100%', padding: 8, borderRadius: 6, marginBottom: 8 }} />
      <input value={p} onChange={e => setP(e.target.value)} placeholder="Contraseña" type="password" style={{ width: '100%', padding: 8, borderRadius: 6, marginBottom: 8 }} />
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => onLogin(u, p)} style={{ padding: '8px 12px', borderRadius: 6, background: 'rgba(255,255,255,0.08)', border: 'none', color: 'white' }}>Ingresar</button>
        <button onClick={onCancel} style={{ padding: '8px 12px', borderRadius: 6, background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: 'white' }}>Cancelar</button>
      </div>
    </div>
  );
}

function RegisterForm({ onCancel, onSubmit }) {
  const [name, setName] = useState(''); const [username, setUsername] = useState(''); const [pass, setPass] = useState(''); const [course, setCourse] = useState('3A');
  return (
    <div style={{ padding: 12, background: 'rgba(255,255,255,0.02)', borderRadius: 8, maxWidth: 420 }}>
      <h3 style={{ marginTop: 0 }}>Registro de alumno</h3>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Nombre completo" style={{ width: '100%', padding: 8, borderRadius: 6, marginBottom: 8 }} />
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Usuario (ej: juan.perez)" style={{ width: '100%', padding: 8, borderRadius: 6, marginBottom: 8 }} />
      <input value={pass} onChange={e => setPass(e.target.value)} placeholder="Contraseña" type="password" style={{ width: '100%', padding: 8, borderRadius: 6, marginBottom: 8 }} />
      <input value={course} onChange={e => setCourse(e.target.value)} placeholder="Curso (ej: 3A)" style={{ width: '100%', padding: 8, borderRadius: 6, marginBottom: 8 }} />
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => onSubmit({ name, username, password: pass, course })} style={{ padding: '8px 12px', borderRadius: 6, background: 'rgba(255,255,255,0.08)', border: 'none', color: 'white' }}>Enviar registro</button>
        <button onClick={onCancel} style={{ padding: '8px 12px', borderRadius: 6, background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: 'white' }}>Cancelar</button>
      </div>
      <p style={{ fontSize: 12, opacity: 0.85, marginTop: 8 }}>* El profesor validará tu cuenta antes de que puedas rendir.</p>
    </div>
  );
}

function TeacherPanel({ users, pending, approve, reject, createExam, exams, records }) {
  const [showCreate, setShowCreate] = useState(false);
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style={{ padding: 12, background: 'rgba(255,255,255,0.02)', borderRadius: 8 }}>
          <h3 style={{ marginTop: 0 }}>Solicitudes de registro</h3>
          {pending.length === 0 && <p style={{ opacity: 0.8 }}>No hay cuentas pendientes</p>}
          {pending.map(u => (
            <div key={u.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.03)', padding: '8px 0' }}>
              <div>
                <div style={{ fontWeight: 700 }}>{u.name} • {u.course}</div>
                <div style={{ opacity: 0.85 }}>{u.username}</div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => approve(u.id)} style={{ padding: '6px 10px', borderRadius: 6, background: 'rgba(255,255,255,0.08)', border: 'none', color: 'white' }}>Aprobar</button>
                <button onClick={() => reject(u.id)} style={{ padding: '6px 10px', borderRadius: 6, background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: 'white' }}>Rechazar</button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: 12, background: 'rgba(255,255,255,0.02)', borderRadius: 8 }}>
          <h3 style={{ marginTop: 0 }}>Crear examen</h3>
          <p style={{ opacity: 0.85 }}>Organizalo por curso y Núcleo (1..7)</p>
          <button onClick={() => setShowCreate(s => !s)} style={{ marginTop: 8, padding: '8px 12px', borderRadius: 6, background: 'rgba(255,255,255,0.08)', border: 'none', color: 'white' }}>{showCreate ? 'Cancelar' : 'Nuevo examen'}</button>
          {showCreate && <ExamBuilder onCreate={createExam} />}
        </div>
      </div>

      <div style={{ marginTop: 12, padding: 12, background: 'rgba(255,255,255,0.02)', borderRadius: 8 }}>
        <h3 style={{ marginTop: 0 }}>Exámenes creados</h3>
        {exams.map(e => (
          <div key={e.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', padding: '8px 0' }}>
            <div style={{ fontWeight: 700 }}>{e.title} — {e.course} • Núcleo {e.nucleo}</div>
            <div style={{ opacity: 0.85 }}>Items: {e.items.length}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 12, padding: 12, background: 'rgba(255,255,255,0.02)', borderRadius: 8 }}>
        <h3 style={{ marginTop: 0 }}>Registros de alumnos</h3>
        {records.map(r => (
          <div key={r.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', padding: '8px 0', display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontWeight: 700 }}>{r.studentName} — {r.course}</div>
              <div style={{ opacity: 0.85 }}>{new Date(r.date).toLocaleString()} • {r.score}/{r.total}</div>
            </div>
            <div style={{ opacity: 0.9 }}>{r.graded ? 'Autoevaluado' : ''}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExamBuilder({ onCreate }) {
  const [title, setTitle] = useState(''); const [course, setCourse] = useState('3A'); const [nucleo, setNucleo] = useState('1');
  const [items, setItems] = useState([]);
  const [qtext, setQtext] = useState(''); const [type, setType] = useState('mcq'); const [optA, setOptA] = useState(''); const [optB, setOptB] = useState(''); const [optC, setOptC] = useState(''); const [correct, setCorrect] = useState('A'); const [shortCorrect, setShortCorrect] = useState('');

  function addItem() {
    const base = { id: 'i_' + Date.now(), type, question: qtext };
    if (type === 'mcq') base.options = [{ key: 'A', text: optA }, { key: 'B', text: optB }, { key: 'C', text: optC }], base.correct = correct;
    if (type === 'tf') base.correct = correct === 'A' ? 'Verdadero' : 'Falso';
    if (type === 'short') base.correct = shortCorrect;
    setItems(prev => [...prev, base]);
    setQtext(''); setOptA(''); setOptB(''); setOptC(''); setShortCorrect('');
  }

  function submit() { if (!title || items.length === 0) return alert('Falta título o ítems'); onCreate({ title, course, nucleo, items }); setTitle(''); setItems([]); alert('Examen creado'); }

  return (
    <div style={{ marginTop: 12 }}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Título del examen" style={{ width: '100%', padding: 8, borderRadius: 6, marginBottom: 8 }} />
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <input value={course} onChange={e => setCourse(e.target.value)} placeholder="Curso (ej: 3A)" style={{ padding: 8, borderRadius: 6 }} />
        <select value={nucleo} onChange={e => setNucleo(e.target.value)} style={{ padding: 8, borderRadius: 6 }}>
          <option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option><option>7</option>
        </select>
      </div>

      <textarea value={qtext} onChange={e => setQtext(e.target.value)} placeholder="Texto de la pregunta" style={{ width: '100%', padding: 8, borderRadius: 6, marginBottom: 8 }} />

      <div style={{ marginBottom: 8 }}>
        <select value={type} onChange={e => setType(e.target.value)} style={{ padding: 8, borderRadius: 6 }}>
          <option value="mcq">Múltiple opción</option>
          <option value="tf">Verdadero/Falso</option>
          <option value="short">Respuesta corta</option>
        </select>
      </div>

      {type === 'mcq' && (
        <div style={{ display: 'grid', gap: 8, marginBottom: 8 }}>
          <input value={optA} onChange={e => setOptA(e.target.value)} placeholder="Opción A" style={{ padding: 8, borderRadius: 6 }} />
          <input value={optB} onChange={e => setOptB(e.target.value)} placeholder="Opción B" style={{ padding: 8, borderRadius: 6 }} />
          <input value={optC} onChange={e => setOptC(e.target.value)} placeholder="Opción C" style={{ padding: 8, borderRadius: 6 }} />
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <label style={{ fontSize: 14 }}>Correcta:</label>
            <select value={correct} onChange={e => setCorrect(e.target.value)} style={{ padding: 8, borderRadius: 6 }}><option>A</option><option>B</option><option>C</option></select>
          </div>
        </div>
      )}

      {type === 'tf' && (
        <div style={{ marginBottom: 8 }}>
          <label style={{ fontSize: 14 }}>Correcta:</label>
          <select value={correct} onChange={e => setCorrect(e.target.value)} style={{ padding: 8, borderRadius: 6 }}><option value="A">Verdadero</option><option value="B">Falso</option></select>
        </div>
      )}

      {type === 'short' && (
        <div style={{ marginBottom: 8 }}>
          <input value={shortCorrect} onChange={e => setShortCorrect(e.target.value)} placeholder="Respuesta correcta (opcional autocorr.)" style={{ padding: 8, borderRadius: 6 }} />
        </div>
      )}

      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={addItem} style={{ padding: '8px 12px', borderRadius: 6, background: 'rgba(255,255,255,0.08)', border: 'none', color: 'white' }}>Agregar ítem</button>
        <button onClick={submit} style={{ padding: '8px 12px', borderRadius: 6, background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: 'white' }}>Crear examen</button>
      </div>

      <div style={{ marginTop: 8 }}>
        <h5 style={{ margin: 0 }}>Ítems ({items.length})</h5>
        {items.map(it => <div key={it.id} style={{ fontSize: 14, padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>{it.question} • {it.type}</div>)}
      </div>
    </div>
  );
}

function StudentPanel({ user, exams, submitExam, records }) {
  const [openExam, setOpenExam] = useState(null);
  const [answers, setAnswers] = useState({});

  function startExam(ex) { setOpenExam(ex); setAnswers({}); }
  function setAnswer(idx, val) { setAnswers(prev => ({ ...prev, [idx]: val })); }
  function finish() {
    const arr = (openExam.items || []).map((it, idx) => answers[idx] || '');
    submitExam(openExam.id, arr);
    setOpenExam(null);
  }

  return (
    <div>
      <h3>Exámenes disponibles para {user.course}</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12, marginTop: 12 }}>
        {exams.map(e => (
          <div key={e.id} style={{ padding: 12, background: 'rgba(255,255,255,0.02)', borderRadius: 8 }}>
            <div style={{ fontWeight: 700 }}>{e.title}</div>
            <div style={{ opacity: 0.85 }}>Núcleo {e.nucleo} • Ítems: {e.items.length}</div>
            <div style={{ marginTop: 8 }}>
              <button onClick={() => startExam(e)} style={{ padding: '8px 12px', borderRadius: 6, background: 'rgba(255,255,255,0.08)', border: 'none', color: 'white' }}>Iniciar</button>
            </div>
          </div>
        ))}
      </div>

      {openExam && (
        <div style={{ marginTop: 12, padding: 12, background: 'rgba(255,255,255,0.02)', borderRadius: 8 }}>
          <h4 style={{ marginTop: 0 }}>{openExam.title} — {openExam.course} Núcleo {openExam.nucleo}</h4>
          <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {openExam.items.map((it, idx) => (
              <div key={it.id} style={{ padding: 10, background: 'rgba(255,255,255,0.01)', borderRadius: 6 }}>
                <div style={{ fontWeight: 700 }}>{idx + 1}. {it.question}</div>
                {it.type === 'mcq' && (
                  <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {it.options.map(o => (
                      <label key={o.key} style={{ fontSize: 14 }}><input type="radio" name={`q${idx}`} onChange={() => setAnswer(idx, o.key)} /> {' '} {o.key}. {o.text}</label>
                    ))}
                  </div>
                )}
                {it.type === 'tf' && (
                  <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
                    <button onClick={() => setAnswer(idx, 'Verdadero')} style={{ padding: '6px 10px', borderRadius: 6, background: 'rgba(255,255,255,0.04)', border: 'none' }}>Verdadero</button>
                    <button onClick={() => setAnswer(idx, 'Falso')} style={{ padding: '6px 10px', borderRadius: 6, background: 'rgba(255,255,255,0.04)', border: 'none' }}>Falso</button>
                  </div>
                )}
                {it.type === 'short' && (
                  <input onChange={e => setAnswer(idx, e.target.value)} placeholder="Escribe tu respuesta" style={{ width: '100%', padding: 8, borderRadius: 6, marginTop: 8 }} />
                )}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
            <button onClick={finish} style={{ padding: '8px 12px', borderRadius: 6, background: 'rgba(255,255,255,0.08)', border: 'none', color: 'white' }}>Enviar examen</button>
            <button onClick={() => setOpenExam(null)} style={{ padding: '8px 12px', borderRadius: 6, background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: 'white' }}>Cancelar</button>
          </div>
        </div>
      )}

      <div style={{ marginTop: 12, padding: 12, background: 'rgba(255,255,255,0.02)', borderRadius: 8 }}>
        <h4 style={{ marginTop: 0 }}>Mis envíos</h4>
        {records.length === 0 && <p style={{ opacity: 0.8 }}>No tenés envíos aún</p>}
        {records.map(r => (
          <div key={r.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', padding: '8px 0' }}>
            <div style={{ fontWeight: 700 }}>{r.examId} • {r.score}/{r.total}</div>
            <div style={{ opacity: 0.85 }}>{new Date(r.date).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}