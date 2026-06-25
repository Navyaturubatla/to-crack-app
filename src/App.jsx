import { useState, useEffect, useRef } from 'react'

// ── CINEMATIC THEMES ──────────────────────────────────────────────────────────
const THEMES = {
  sakura: {
    name: 'Sakura Night', free: true, points: 0, emoji: '🌸',
    bg: 'linear-gradient(160deg,#1a0a2e 0%,#2d1b4e 40%,#4a1942 70%,#1a0a2e 100%)',
    card: 'rgba(255,180,200,0.10)', accent: '#ff6eb4', text: '#ffe4f0', sub: '#ff9dd3',
    border: 'rgba(255,110,180,0.25)', glow: '0 0 40px rgba(255,110,180,0.3), 0 8px 32px rgba(0,0,0,0.5)',
    particles: ['🌸','🌺','🌷','💮','🪷','✨'], desc: 'Cherry blossoms under midnight sky',
  },
  ocean: {
    name: 'Abyss Ocean', free: true, points: 0, emoji: '🌊',
    bg: 'linear-gradient(180deg,#000d1a 0%,#001f3f 30%,#003366 60%,#00509e 85%,#0077b6 100%)',
    card: 'rgba(0,100,200,0.12)', accent: '#00c8ff', text: '#b3e8ff', sub: '#48cae4',
    border: 'rgba(0,200,255,0.2)', glow: '0 0 50px rgba(0,200,255,0.25), 0 8px 32px rgba(0,0,0,0.6)',
    particles: ['🫧','💠','🐚','🌊','💎','🔵'], desc: 'Deep sea bioluminescence',
  },
  forest: {
    name: 'Mystic Forest', free: true, points: 0, emoji: '🌿',
    bg: 'linear-gradient(160deg,#0a1f0a 0%,#0d2b0d 30%,#1a3d1a 60%,#0f2d1a 100%)',
    card: 'rgba(50,180,50,0.08)', accent: '#4ade80', text: '#d1fae5', sub: '#86efac',
    border: 'rgba(74,222,128,0.2)', glow: '0 0 40px rgba(74,222,128,0.2), 0 8px 32px rgba(0,0,0,0.6)',
    particles: ['🍃','🌿','🍀','✨','🌱','🦋'], desc: 'Enchanted emerald woodland',
  },
  sunset: {
    name: 'Golden Sunset', free: true, points: 0, emoji: '🌅',
    bg: 'linear-gradient(170deg,#0d0221 0%,#3d0c02 20%,#8b2500 40%,#d4500a 60%,#f4a118 80%,#ffd700 100%)',
    card: 'rgba(255,160,20,0.10)', accent: '#fbbf24', text: '#fef3c7', sub: '#fcd34d',
    border: 'rgba(251,191,36,0.25)', glow: '0 0 50px rgba(251,191,36,0.3), 0 8px 32px rgba(0,0,0,0.5)',
    particles: ['🌅','✨','🌟','🦅','☀️','🌄'], desc: 'Horizon ablaze with gold',
  },
  galaxy: {
    name: 'Galaxy Core', free: false, points: 50, emoji: '🌌',
    bg: 'radial-gradient(ellipse at 20% 50%,#1a0533 0%,#0d0221 40%,#000510 100%)',
    card: 'rgba(138,43,226,0.10)', accent: '#a855f7', text: '#ede9fe', sub: '#c084fc',
    border: 'rgba(168,85,247,0.25)', glow: '0 0 60px rgba(168,85,247,0.35), 0 8px 32px rgba(0,0,0,0.7)',
    particles: ['⭐','🌟','💫','✨','🌠','🪐'], desc: 'Heart of the cosmos',
  },
  neon: {
    name: 'Neon Tokyo', free: false, points: 70, emoji: '⚡',
    bg: 'linear-gradient(135deg,#0a0015 0%,#120025 40%,#050010 70%,#000a1a 100%)',
    card: 'rgba(0,255,200,0.07)', accent: '#00ffe5', text: '#ccfffa', sub: '#5fffec',
    border: 'rgba(0,255,229,0.2)', glow: '0 0 60px rgba(0,255,229,0.3), 0 8px 32px rgba(0,0,0,0.8)',
    particles: ['⚡','💡','🔮','✨','🌀','💥'], desc: 'Cyberpunk city lights',
  },
  lava: {
    name: 'Lava Realm', free: false, points: 85, emoji: '🌋',
    bg: 'radial-gradient(ellipse at 50% 100%,#7f1d1d 0%,#450a0a 40%,#1c0202 80%,#000000 100%)',
    card: 'rgba(239,68,68,0.10)', accent: '#f97316', text: '#fed7aa', sub: '#fb923c',
    border: 'rgba(249,115,22,0.25)', glow: '0 0 60px rgba(249,115,22,0.4), 0 8px 32px rgba(0,0,0,0.7)',
    particles: ['🌋','🔥','💥','✨','🫠','⚡'], desc: 'Volcanic fire and fury',
  },
  aurora: {
    name: 'Aurora Borealis', free: false, points: 100, emoji: '🌌',
    bg: 'linear-gradient(160deg,#000c14 0%,#003322 25%,#004433 45%,#002244 65%,#110022 85%,#000c14 100%)',
    card: 'rgba(0,255,150,0.07)', accent: '#34d399', text: '#d1fae5', sub: '#6ee7b7',
    border: 'rgba(52,211,153,0.2)', glow: '0 0 80px rgba(52,211,153,0.3), 0 0 40px rgba(139,92,246,0.2), 0 8px 32px rgba(0,0,0,0.7)',
    particles: ['🌌','💚','💜','✨','🌟','🫧'], desc: 'Northern lights at midnight',
  },
}

// ── FLOATING PARTICLES ────────────────────────────────────────────────────────
function FloatingParticles({ theme }) {
  const emojis = theme.particles || []
  if (!emojis.length) return null
  return (
    <div style={{ position:'fixed', inset:0, pointerEvents:'none', overflow:'hidden', zIndex:0 }}>
      {Array.from({ length: 16 }).map((_, i) => (
        <span key={i} style={{
          position:'absolute', left:`${(i*6.25+Math.random()*6)}%`, bottom:'-10%',
          fontSize:`${12+i%3*8}px`, opacity:0,
          animation:`floatRise ${6+i%4*2}s ease-in ${i*0.5}s infinite`,
        }}>{emojis[i % emojis.length]}</span>
      ))}
    </div>
  )
}

// ── STORAGE ───────────────────────────────────────────────────────────────────
const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch { return d } }
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }

// ── WELCOME PAGE ──────────────────────────────────────────────────────────────
function WelcomePage({ onEnter }) {
  const [visible, setVisible] = useState(false)
  const [crackVisible, setCrackVisible] = useState(false)
  const [tagVisible, setTagVisible] = useState(false)
  const [btnVisible, setBtnVisible] = useState(false)
  const [particles, setParticles] = useState([])

  useEffect(() => {
    setTimeout(() => setVisible(true), 100)
    setTimeout(() => setCrackVisible(true), 600)
    setTimeout(() => setTagVisible(true), 1200)
    setTimeout(() => setBtnVisible(true), 1800)
    const p = Array.from({length:30}, (_,i) => ({
      id:i, x: Math.random()*100, y: Math.random()*100,
      size: 4+Math.random()*10, dur: 3+Math.random()*5,
      delay: Math.random()*4, emoji: ['✨','⭐','💫','🌟','✅'][i%5]
    }))
    setParticles(p)
  }, [])

  return (
    <div style={{
      minHeight:'100vh', position:'relative', overflow:'hidden',
      background:'linear-gradient(135deg,#0a0015 0%,#0d0221 30%,#1a0533 60%,#0a0010 100%)',
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
    }}>
      {/* Animated bg orbs */}
      <div style={{position:'absolute',width:'600px',height:'600px',borderRadius:'50%',
        background:'radial-gradient(circle,rgba(168,85,247,0.15) 0%,transparent 70%)',
        top:'-100px',left:'-100px',animation:'orbFloat 8s ease-in-out infinite'}}/>
      <div style={{position:'absolute',width:'500px',height:'500px',borderRadius:'50%',
        background:'radial-gradient(circle,rgba(255,110,180,0.12) 0%,transparent 70%)',
        bottom:'-80px',right:'-80px',animation:'orbFloat 10s ease-in-out 2s infinite reverse'}}/>
      <div style={{position:'absolute',width:'400px',height:'400px',borderRadius:'50%',
        background:'radial-gradient(circle,rgba(0,200,255,0.10) 0%,transparent 70%)',
        top:'40%',right:'10%',animation:'orbFloat 7s ease-in-out 1s infinite'}}/>

      {/* Floating particles */}
      {particles.map(p => (
        <div key={p.id} style={{
          position:'absolute', left:`${p.x}%`, top:`${p.y}%`,
          fontSize:`${p.size}px`, opacity:0,
          animation:`sparkle ${p.dur}s ease-in-out ${p.delay}s infinite`,
          pointerEvents:'none',
        }}>{p.emoji}</div>
      ))}

      {/* Crack line effect */}
      <div style={{
        position:'absolute', top:0, left:'50%', width:'1px',
        height: crackVisible ? '100%' : '0%',
        background:'linear-gradient(to bottom,transparent,rgba(168,85,247,0.6),rgba(255,110,180,0.6),transparent)',
        transition:'height 0.8s cubic-bezier(.16,1,.3,1)',
        boxShadow:'0 0 20px rgba(168,85,247,0.8)',
        transform:'translateX(-50%)',
      }}/>

      {/* Main content */}
      <div style={{textAlign:'center',padding:'2rem',zIndex:1,maxWidth:'600px'}}>

        {/* Icon */}
        <div style={{
          fontSize:'72px', marginBottom:'24px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'scale(1) translateY(0)' : 'scale(0.5) translateY(30px)',
          transition:'all 0.8s cubic-bezier(.34,1.56,.64,1)',
          filter:'drop-shadow(0 0 30px rgba(168,85,247,0.8))',
          display:'inline-block',
          animation: visible ? 'iconFloat 3s ease-in-out 1s infinite' : 'none',
        }}>✅</div>

        {/* TO- */}
        <div style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(40px)',
          transition:'all 0.7s cubic-bezier(.16,1,.3,1) 0.2s',
        }}>
          <span style={{
            fontFamily:'Sora,sans-serif', fontSize:'clamp(48px,10vw,88px)',
            fontWeight:'800', letterSpacing:'-0.04em',
            background:'linear-gradient(135deg,#ffffff 0%,#e2d9f3 50%,#c084fc 100%)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
            display:'inline-block', lineHeight:1,
            filter:'drop-shadow(0 0 20px rgba(192,132,252,0.5))',
          }}>TO-</span>
        </div>

        {/* CRACK */}
        <div style={{
          opacity: crackVisible ? 1 : 0,
          transform: crackVisible ? 'translateY(0) skewX(0deg)' : 'translateY(20px) skewX(-5deg)',
          transition:'all 0.6s cubic-bezier(.34,1.56,.64,1)',
        }}>
          <span style={{
            fontFamily:'Sora,sans-serif', fontSize:'clamp(56px,12vw,104px)',
            fontWeight:'800', letterSpacing:'-0.04em',
            background:'linear-gradient(135deg,#ff6eb4 0%,#a855f7 50%,#00c8ff 100%)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
            display:'inline-block', lineHeight:1,
            backgroundSize:'200% 200%',
            animation:'shimmerText 3s ease-in-out infinite',
            filter:'drop-shadow(0 0 30px rgba(255,110,180,0.6))',
          }}>CRACK</span>
        </div>

        {/* LIST */}
        <div style={{
          opacity: crackVisible ? 1 : 0,
          transform: crackVisible ? 'translateY(0)' : 'translateY(20px)',
          transition:'all 0.6s cubic-bezier(.16,1,.3,1) 0.15s',
        }}>
          <span style={{
            fontFamily:'Sora,sans-serif', fontSize:'clamp(40px,8vw,72px)',
            fontWeight:'800', letterSpacing:'0.1em',
            background:'linear-gradient(135deg,#ffffff 0%,#94a3b8 100%)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
            display:'inline-block', lineHeight:1.1,
          }}>LIST</span>
        </div>

        {/* Tagline */}
        <div style={{
          opacity: tagVisible ? 1 : 0,
          transform: tagVisible ? 'translateY(0)' : 'translateY(20px)',
          transition:'all 0.6s ease',
          marginTop:'20px',
        }}>
          <p style={{
            fontSize:'clamp(14px,3vw,18px)', color:'rgba(200,180,255,0.8)',
            fontWeight:'500', letterSpacing:'0.08em', fontFamily:'Inter,sans-serif',
          }}>
            CRACK YOUR TASKS. UNLOCK YOUR WORLD.
          </p>
          <div style={{display:'flex',justifyContent:'center',gap:'20px',marginTop:'14px',flexWrap:'wrap'}}>
            {['🏆 Earn Points','🎨 Unlock Themes','✅ Stay Productive'].map(f=>(
              <span key={f} style={{fontSize:'12px',color:'rgba(168,85,247,0.9)',fontWeight:'600',
                background:'rgba(168,85,247,0.1)',padding:'5px 12px',borderRadius:'99px',
                border:'1px solid rgba(168,85,247,0.25)'}}>
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div style={{
          opacity: btnVisible ? 1 : 0,
          transform: btnVisible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.9)',
          transition:'all 0.5s cubic-bezier(.34,1.56,.64,1)',
          marginTop:'36px',
        }}>
          <button onClick={onEnter} style={{
            padding:'16px 52px', fontSize:'16px', fontWeight:'800',
            fontFamily:'Sora,sans-serif', letterSpacing:'0.05em',
            border:'none', borderRadius:'99px', cursor:'pointer',
            background:'linear-gradient(135deg,#a855f7,#ff6eb4,#00c8ff)',
            backgroundSize:'200% 200%',
            animation:'shimmerText 2s ease-in-out infinite',
            color:'#fff',
            boxShadow:'0 0 40px rgba(168,85,247,0.6), 0 0 80px rgba(255,110,180,0.3)',
            transition:'transform 0.2s, box-shadow 0.2s',
          }}
            onMouseOver={e=>{e.target.style.transform='scale(1.06)';e.target.style.boxShadow='0 0 60px rgba(168,85,247,0.8), 0 0 100px rgba(255,110,180,0.4)'}}
            onMouseOut={e=>{e.target.style.transform='scale(1)';e.target.style.boxShadow='0 0 40px rgba(168,85,247,0.6), 0 0 80px rgba(255,110,180,0.3)'}}>
            GET STARTED →
          </button>
          <p style={{color:'rgba(150,130,200,0.6)',fontSize:'12px',marginTop:'14px',fontWeight:'500'}}>
            Free forever · No credit card needed
          </p>
        </div>
      </div>
    </div>
  )
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage]         = useState('welcome')
  const [authMode, setAuthMode] = useState('signup')
  const [users, setUsers]       = useState(() => load('tda_users', {}))
  const [me, setMe]             = useState(() => load('tda_me', null))
  const [settingsTab, setSettingsTab] = useState('profile')
  const [taskInput, setTaskInput]     = useState('')
  const [fName, setFName]   = useState('')
  const [fEmail, setFEmail] = useState('')
  const [fPass, setFPass]   = useState('')
  const [fErr, setFErr]     = useState('')
  const [editName, setEditName]   = useState('')
  const [unlockMsg, setUnlockMsg] = useState('')
  const [toast, setToast]         = useState('')

  const u = me ? users[me] : null
  const T = u ? (THEMES[u.theme] || THEMES.sakura) : THEMES.sakura

  useEffect(() => {
    if (me && users[me]) setPage('todo')
    else if (load('tda_seen_welcome', false)) setPage('auth')
  }, [])

  useEffect(() => { save('tda_users', users) }, [users])
  useEffect(() => { save('tda_me', me) }, [me])

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500) }
  const upd = (patch) => setUsers(p => ({ ...p, [me]: { ...p[me], ...patch } }))

  const handleGetStarted = () => {
    save('tda_seen_welcome', true)
    setPage('auth')
  }

  // AUTH
  const doSignup = () => {
    if (!fName || !fEmail || !fPass) return setFErr('Fill all fields!')
    if (users[fEmail]) return setFErr('Account exists — log in instead!')
    const newUser = {
      name:fName, email:fEmail, password:fPass,
      tasks:[], points:0,
      unlockedThemes:['sakura','ocean','forest','sunset'],
      theme:'sakura', joined: new Date().toLocaleDateString(),
    }
    setUsers(p => ({ ...p, [fEmail]: newUser }))
    setMe(fEmail); setFErr(''); setPage('todo')
  }

  const doLogin = () => {
    if (!fEmail || !fPass) return setFErr('Fill all fields!')
    const user = users[fEmail]
    if (!user) return setFErr('No account found!')
    if (user.password !== fPass) return setFErr('Wrong password!')
    setMe(fEmail); setFErr(''); setPage('todo')
  }

  const logout = () => { setMe(null); setPage('auth'); setFName(''); setFEmail(''); setFPass('') }

  // TASKS
  const addTask = () => {
    if (!taskInput.trim()) return
    upd({ tasks: [{ id:Date.now(), text:taskInput.trim(), done:false, created:new Date().toLocaleDateString() }, ...u.tasks] })
    setTaskInput('')
  }

  const toggleTask = (id) => {
    const task = u.tasks.find(t => t.id === id)
    if (!task) return
    const gaining = !task.done
    upd({
      tasks: u.tasks.map(t => t.id===id ? {...t,done:!t.done} : t),
      points: gaining ? u.points+5 : Math.max(0,u.points-5)
    })
    if (gaining) showToast('✨ +5 points earned!')
  }

  const deleteTask = (id) => upd({ tasks: u.tasks.filter(t => t.id!==id) })

  // THEMES
  const unlockTheme = (key) => {
    const t = THEMES[key]
    if (!t || u.unlockedThemes.includes(key)) return
    if (u.points < t.points) { setUnlockMsg(`Need ${t.points - u.points} more points!`); setTimeout(()=>setUnlockMsg(''),2500); return }
    upd({ points: u.points - t.points, unlockedThemes: [...u.unlockedThemes, key] })
    showToast(`🎨 ${t.name} unlocked!`)
  }

  const applyTheme = (key) => {
    if (!u.unlockedThemes.includes(key)) return
    upd({ theme: key })
    showToast(`${THEMES[key].emoji} Theme applied!`)
  }

  const completed = u?.tasks.filter(t=>t.done).length || 0
  const remaining = u?.tasks.filter(t=>!t.done).length || 0

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@700;800&display=swap');
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:'Inter',sans-serif}
    @keyframes floatRise{0%{transform:translateY(0) scale(1) rotate(0deg);opacity:0}10%{opacity:0.7}90%{opacity:0.4}100%{transform:translateY(-110vh) scale(0.5) rotate(360deg);opacity:0}}
    @keyframes slideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
    @keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(10px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
    @keyframes shimmerText{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
    @keyframes orbFloat{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(30px,-20px) scale(1.05)}66%{transform:translate(-20px,15px) scale(0.97)}}
    @keyframes iconFloat{0%,100%{transform:scale(1) translateY(0) rotate(-3deg)}50%{transform:scale(1.08) translateY(-10px) rotate(3deg)}}
    @keyframes sparkle{0%,100%{opacity:0;transform:scale(0.5)}50%{opacity:0.8;transform:scale(1.2)}}
    @keyframes glowPulse{0%,100%{box-shadow:${T.glow}}50%{box-shadow:${T.glow}}}
    .task-row{animation:slideUp 0.2s ease}
    input{outline:none!important}
    ::-webkit-scrollbar{width:4px}
    ::-webkit-scrollbar-thumb{background:${T.accent}44;border-radius:10px}
  `

  const wrap = {
    minHeight:'100vh', background:T.bg,
    display:'flex', alignItems:'center', justifyContent:'center',
    padding:'1rem', position:'relative', transition:'background 0.6s',
  }
  const card = {
    background:T.card, backdropFilter:'blur(20px)',
    borderRadius:'28px', padding:'2rem', width:'100%', maxWidth:'460px',
    boxShadow:T.glow, border:`1px solid ${T.border}`,
    position:'relative', zIndex:1, transition:'all 0.5s',
  }
  const inp = {
    width:'100%', padding:'12px 16px', marginBottom:'12px',
    borderRadius:'14px', border:`1.5px solid ${T.border}`,
    fontSize:'14px', background:'rgba(255,255,255,0.07)',
    color:T.text, fontFamily:'Inter,sans-serif',
  }
  const mainBtn = {
    width:'100%', padding:'13px', background:T.accent,
    color:'#000', border:'none', borderRadius:'14px',
    fontSize:'14px', fontWeight:'700', cursor:'pointer', marginTop:'6px',
    boxShadow:`0 4px 20px ${T.accent}55`,
  }
  const tabBtn = (active) => ({
    flex:1, padding:'9px', border:'none', borderRadius:'12px',
    background: active ? T.accent : 'transparent',
    color: active ? '#000' : T.sub,
    fontWeight:'700', fontSize:'12px', cursor:'pointer', transition:'all 0.2s',
  })
  const statCard = (icon, label, value) => (
    <div style={{background:'rgba(255,255,255,0.05)',borderRadius:'16px',padding:'16px',textAlign:'center',border:`1px solid ${T.border}`}}>
      <div style={{fontSize:'28px',marginBottom:'6px'}}>{icon}</div>
      <div style={{fontSize:'24px',fontWeight:'800',color:T.accent,fontFamily:'Sora,sans-serif'}}>{value}</div>
      <div style={{fontSize:'11px',color:T.sub,marginTop:'3px',fontWeight:'500'}}>{label}</div>
    </div>
  )

  if (page === 'welcome') return (
    <>
      <style>{css}</style>
      <WelcomePage onEnter={handleGetStarted} />
    </>
  )

  return (
    <>
      <style>{css}</style>
      <div style={wrap}>
        <FloatingParticles theme={T} />

        {toast && (
          <div style={{
            position:'fixed', bottom:'24px', left:'50%', transform:'translateX(-50%)',
            background:T.accent, color:'#000', padding:'10px 22px', borderRadius:'99px',
            fontWeight:'700', fontSize:'13px', zIndex:99,
            animation:'toastIn 0.3s ease', boxShadow:`0 4px 20px ${T.accent}66`,
          }}>{toast}</div>
        )}

        <div style={card}>

          {/* App name header */}
          {(page==='auth') && (
            <div style={{textAlign:'center',marginBottom:'1.5rem'}}>
              <div style={{
                fontFamily:'Sora,sans-serif', fontSize:'13px', fontWeight:'800',
                letterSpacing:'0.15em', color:T.accent, marginBottom:'4px',
              }}>TO-CRACK LIST ✅</div>
            </div>
          )}

          {/* ── AUTH ── */}
          {page==='auth' && (
            <div style={{animation:'slideUp 0.3s ease'}}>
              <div style={{textAlign:'center',marginBottom:'1.5rem'}}>
                <h1 style={{fontFamily:'Sora,sans-serif',fontSize:'24px',color:T.text,letterSpacing:'-0.02em'}}>
                  {authMode==='signup' ? 'Create Account' : 'Welcome Back'}
                </h1>
                <p style={{color:T.sub,fontSize:'13px',marginTop:'6px'}}>
                  {authMode==='signup' ? 'Complete tasks · Earn points · Unlock worlds' : 'Your tasks and progress await'}
                </p>
              </div>
              {fErr && <div style={{background:'rgba(239,68,68,0.15)',border:'1px solid rgba(239,68,68,0.3)',color:'#fca5a5',padding:'10px 14px',borderRadius:'12px',fontSize:'13px',marginBottom:'14px'}}>⚠️ {fErr}</div>}
              {authMode==='signup' && <input style={inp} placeholder="Your name" value={fName} onChange={e=>setFName(e.target.value)} />}
              <input style={inp} placeholder="Email address" value={fEmail} onChange={e=>setFEmail(e.target.value)} />
              <input style={inp} type="password" placeholder="Password" value={fPass} onChange={e=>setFPass(e.target.value)}
                onKeyDown={e=>e.key==='Enter'&&(authMode==='signup'?doSignup():doLogin())} />
              <button style={mainBtn} onClick={authMode==='signup'?doSignup:doLogin}>
                {authMode==='signup' ? 'Create Account 🚀' : 'Log In →'}
              </button>
              <p style={{textAlign:'center',marginTop:'16px',fontSize:'13px',color:T.sub}}>
                {authMode==='signup'?'Already have an account? ':'New here? '}
                <span style={{color:T.accent,cursor:'pointer',fontWeight:'700'}}
                  onClick={()=>{setAuthMode(authMode==='signup'?'login':'signup');setFErr('')}}>
                  {authMode==='signup'?'Log in':'Sign up'}
                </span>
              </p>
            </div>
          )}

          {/* ── TODO ── */}
          {page==='todo' && u && (
            <>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'1.2rem'}}>
                <div>
                  <div style={{fontFamily:'Sora,sans-serif',fontSize:'11px',fontWeight:'800',letterSpacing:'0.15em',color:T.accent,marginBottom:'2px'}}>TO-CRACK LIST ✅</div>
                  <h2 style={{fontFamily:'Sora,sans-serif',fontSize:'20px',color:T.text,letterSpacing:'-0.02em'}}>
                    {T.emoji} Hi, {u.name.split(' ')[0]}!
                  </h2>
                  <p style={{fontSize:'12px',color:T.sub,marginTop:'2px'}}>
                    <span style={{color:T.accent,fontWeight:'700'}}>⭐ {u.points} pts</span>{' · '}{completed} done · {remaining} left
                  </p>
                </div>
                <div style={{display:'flex',gap:'8px'}}>
                  <button onClick={()=>{setEditName(u.name);setPage('settings');setSettingsTab('profile')}}
                    style={{background:'rgba(255,255,255,0.08)',border:`1px solid ${T.border}`,borderRadius:'12px',padding:'8px 12px',cursor:'pointer',fontSize:'16px',color:T.text}}>⚙️</button>
                  <button onClick={logout}
                    style={{background:'rgba(255,255,255,0.08)',border:`1px solid ${T.border}`,borderRadius:'12px',padding:'8px 12px',cursor:'pointer',fontSize:'12px',color:T.sub,fontWeight:'600'}}>Exit</button>
                </div>
              </div>

              <div style={{background:'rgba(255,255,255,0.05)',borderRadius:'14px',padding:'12px 16px',marginBottom:'1rem',border:`1px solid ${T.border}`}}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:'8px'}}>
                  <span style={{fontSize:'12px',color:T.sub,fontWeight:'600'}}>🏆 POINTS</span>
                  <span style={{fontSize:'12px',color:T.accent,fontWeight:'700'}}>{u.points} / 100</span>
                </div>
                <div style={{background:'rgba(255,255,255,0.08)',borderRadius:'99px',height:'7px'}}>
                  <div style={{width:`${Math.min(u.points,100)}%`,height:'7px',borderRadius:'99px',
                    background:`linear-gradient(90deg,${T.accent},${T.sub})`,
                    transition:'width 0.6s cubic-bezier(.34,1.56,.64,1)',
                    boxShadow:`0 0 10px ${T.accent}88`}}/>
                </div>
                <p style={{fontSize:'11px',color:T.sub,marginTop:'6px'}}>Complete tasks to earn points & unlock themes ✨</p>
              </div>

              <div style={{display:'flex',gap:'8px',marginBottom:'1rem'}}>
                <input style={{...inp,marginBottom:0,flex:1}} placeholder="Crack your next task..."
                  value={taskInput} onChange={e=>setTaskInput(e.target.value)}
                  onKeyDown={e=>e.key==='Enter'&&addTask()} />
                <button onClick={addTask} style={{padding:'12px 18px',background:T.accent,color:'#000',border:'none',
                  borderRadius:'14px',fontSize:'20px',cursor:'pointer',fontWeight:'700',
                  boxShadow:`0 4px 16px ${T.accent}55`}}>+</button>
              </div>

              <div style={{maxHeight:'300px',overflowY:'auto',paddingRight:'4px'}}>
                {u.tasks.length===0 && (
                  <div style={{textAlign:'center',padding:'2.5rem 0',color:T.sub}}>
                    <div style={{fontSize:'40px',marginBottom:'10px',filter:`drop-shadow(0 0 10px ${T.accent})`}}>📝</div>
                    <div style={{fontSize:'14px',fontWeight:'500'}}>Nothing to crack yet!</div>
                    <div style={{fontSize:'12px',marginTop:'4px',opacity:0.7}}>Add a task above to get started</div>
                  </div>
                )}
                {u.tasks.map(task=>(
                  <div key={task.id} className="task-row" style={{
                    display:'flex',alignItems:'center',gap:'10px',
                    padding:'11px 14px',marginBottom:'7px',borderRadius:'14px',
                    background:task.done?'rgba(255,255,255,0.03)':'rgba(255,255,255,0.07)',
                    border:`1px solid ${task.done?'transparent':T.border}`,transition:'all 0.25s',
                  }}>
                    <div onClick={()=>toggleTask(task.id)} style={{
                      width:'22px',height:'22px',borderRadius:'7px',flexShrink:0,
                      border:`2px solid ${T.accent}`,cursor:'pointer',
                      background:task.done?T.accent:'transparent',
                      display:'flex',alignItems:'center',justifyContent:'center',
                      color:'#000',fontSize:'13px',fontWeight:'700',transition:'all 0.2s',
                      boxShadow:task.done?`0 0 12px ${T.accent}88`:'none',
                    }}>{task.done?'✓':''}</div>
                    <span style={{flex:1,fontSize:'14px',fontWeight:'500',
                      color:task.done?T.sub:T.text,textDecoration:task.done?'line-through':'none',transition:'all 0.2s'}}>
                      {task.text}
                    </span>
                    {task.done && <span style={{fontSize:'11px',color:T.accent,fontWeight:'700',whiteSpace:'nowrap'}}>+5 ⭐</span>}
                    <button onClick={()=>deleteTask(task.id)}
                      style={{background:'none',border:'none',cursor:'pointer',color:T.sub,fontSize:'15px',opacity:0.4}}>✕</button>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ── SETTINGS ── */}
          {page==='settings' && u && (
            <>
              <div style={{display:'flex',alignItems:'center',gap:'12px',marginBottom:'1.5rem'}}>
                <button onClick={()=>setPage('todo')}
                  style={{background:'rgba(255,255,255,0.08)',border:`1px solid ${T.border}`,borderRadius:'12px',padding:'8px 14px',cursor:'pointer',fontSize:'16px',color:T.text}}>←</button>
                <div>
                  <div style={{fontFamily:'Sora,sans-serif',fontSize:'10px',fontWeight:'800',letterSpacing:'0.15em',color:T.accent}}>TO-CRACK LIST ✅</div>
                  <h2 style={{fontFamily:'Sora,sans-serif',fontSize:'18px',color:T.text}}>Settings</h2>
                </div>
              </div>

              <div style={{display:'flex',gap:'6px',background:'rgba(255,255,255,0.05)',borderRadius:'14px',padding:'5px',marginBottom:'1.3rem',border:`1px solid ${T.border}`}}>
                {[['profile','👤 Profile'],['stats','📊 Stats'],['themes','🎨 Themes']].map(([k,l])=>(
                  <button key={k} style={tabBtn(settingsTab===k)} onClick={()=>setSettingsTab(k)}>{l}</button>
                ))}
              </div>

              {settingsTab==='profile' && (
                <div style={{animation:'slideUp 0.2s ease'}}>
                  <div style={{textAlign:'center',marginBottom:'1.5rem'}}>
                    <div style={{width:'72px',height:'72px',borderRadius:'50%',
                      background:`linear-gradient(135deg,${T.accent},${T.sub})`,
                      display:'flex',alignItems:'center',justifyContent:'center',
                      fontSize:'32px',margin:'0 auto 10px',boxShadow:`0 0 24px ${T.accent}66`,
                      color:'#000',fontWeight:'800',fontFamily:'Sora,sans-serif'}}>
                      {u.name[0].toUpperCase()}
                    </div>
                    <div style={{fontSize:'11px',color:T.sub,fontWeight:'600',letterSpacing:'0.05em'}}>MEMBER SINCE {u.joined}</div>
                  </div>
                  <label style={{fontSize:'11px',color:T.sub,fontWeight:'700',display:'block',marginBottom:'6px',letterSpacing:'0.05em'}}>NAME</label>
                  <input style={inp} value={editName} onChange={e=>setEditName(e.target.value)} />
                  <label style={{fontSize:'11px',color:T.sub,fontWeight:'700',display:'block',marginBottom:'6px',letterSpacing:'0.05em'}}>EMAIL</label>
                  <input style={{...inp,opacity:0.6}} value={u.email} readOnly />
                  <button style={mainBtn} onClick={()=>{upd({name:editName});showToast('✅ Profile saved!')}}>Save Changes</button>
                </div>
              )}

              {settingsTab==='stats' && (
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'10px',animation:'slideUp 0.2s ease'}}>
                  {statCard('✅','Tasks Done',completed)}
                  {statCard('⏳','Tasks Left',remaining)}
                  {statCard('📝','Total Tasks',u.tasks.length)}
                  {statCard('⭐','Points',u.points)}
                  {statCard('🎨','Themes Unlocked',u.unlockedThemes.length)}
                  {statCard('🏆','Total Earned',completed*5)}
                </div>
              )}

              {settingsTab==='themes' && (
                <div style={{animation:'slideUp 0.2s ease'}}>
                  {unlockMsg && <div style={{background:'rgba(239,68,68,0.15)',border:'1px solid rgba(239,68,68,0.3)',color:'#fca5a5',padding:'10px 14px',borderRadius:'12px',fontSize:'13px',marginBottom:'12px',textAlign:'center',fontWeight:'600'}}>⚠️ {unlockMsg}</div>}
                  <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'10px'}}>
                    {Object.entries(THEMES).map(([key,t])=>{
                      const unlocked=u.unlockedThemes.includes(key)
                      const active=u.theme===key
                      const afford=u.points>=t.points
                      return (
                        <div key={key} onClick={()=>unlocked?applyTheme(key):unlockTheme(key)} style={{
                          borderRadius:'18px',padding:'14px 12px',textAlign:'center',cursor:'pointer',
                          background:active?`linear-gradient(135deg,${t.accent}33,${t.accent}11)`:'rgba(255,255,255,0.05)',
                          border:active?`2px solid ${t.accent}`:`1px solid ${T.border}`,
                          transform:active?'scale(1.03)':'scale(1)',transition:'all 0.2s',
                        }}>
                          <div style={{width:'100%',height:'48px',borderRadius:'10px',background:t.bg,
                            marginBottom:'8px',display:'flex',alignItems:'center',justifyContent:'center',
                            fontSize:'24px',boxShadow:`0 4px 12px ${t.accent}44`,position:'relative',overflow:'hidden'}}>
                            <span style={{filter:`drop-shadow(0 0 8px ${t.accent})`}}>{t.emoji}</span>
                            {!unlocked && <div style={{position:'absolute',inset:0,background:'rgba(0,0,0,0.55)',display:'flex',alignItems:'center',justifyContent:'center',borderRadius:'10px',fontSize:'18px'}}>🔒</div>}
                          </div>
                          <div style={{fontSize:'11px',fontWeight:'700',color:active?t.accent:T.text,marginBottom:'2px'}}>{t.name}</div>
                          <div style={{fontSize:'9px',color:T.sub,marginBottom:'6px',fontStyle:'italic'}}>{t.desc}</div>
                          {unlocked
                            ? <div style={{fontSize:'11px',fontWeight:'700',color:active?'#000':T.accent,background:active?T.accent:'transparent',border:`1px solid ${T.accent}`,borderRadius:'99px',padding:'3px 10px',display:'inline-block'}}>{active?'✓ Active':'Use this'}</div>
                            : <div style={{fontSize:'11px',fontWeight:'700',background:afford?t.accent:'rgba(255,255,255,0.1)',color:afford?'#000':T.sub,borderRadius:'99px',padding:'4px 10px',display:'inline-block',boxShadow:afford?`0 2px 10px ${t.accent}66`:'none'}}>🔒 {t.points} pts</div>
                          }
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  )
}
