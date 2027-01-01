"""v83 (sobre a v82): trilha dos Objetivos com um acampamento por mês e um passo por semana."""
import sys,os
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:100],s.count(a)); s=s.replace(a,b)
def corta(a,b,novo):
    global s
    assert s.count(a)==1,(a[:80],s.count(a)); i=s.index(a); j=s.index(b,i); s=s[:i]+novo+s[j:]
novo=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'trilha-v83.jsx'),encoding='utf-8').read()
corta('  let stations = allW;\n','  const mGoals = (k) =>','')
rep('const stops = stations.map((w) => {\n    if (w.kind === "m") return w;\n','const stops = allW.map((w) => {\n')
rep('<MontanhaCena state={state} stops={stops}','<MontanhaCena state={state} months={camps} stops={stops}')
rep('function MontanhaCena({ state, stops,',novo+'function MontanhaCena({ state, months, stops,')
rep('const cam = useRef(null), fundo = useRef(null);\n  const [pts, setPts] = useState([]);\n','const fundo = useRef(null);\n')
corta('  const N = stops.length;\n  React.useLayoutEffect(','  useV3Hora((h) => { if (fundo.current) fundo','''  const iS = stops.indexOf(sel), { camps, passos } = v3Trilha(months, stops), eu = passos[i0] || { x: 296, y: 578 };
''')
corta('        <path d={V3_OT} fill="none"','        <g dangerouslySetInnerHTML={{ __html: fs.slice(0, 5)','''        {passos.map(({ w, x, y, ang }) => { const on = w === sel, ag = w.key === curW; return <ellipse key={w.key} cx={x} cy={y} rx={on || ag ? 4.4 : 3.1} ry={on || ag ? 2.9 : 1.9} transform={`rotate(${ang} ${x} ${y})`} fill={ag ? "#ffb347" : w.past ? "#f0902c" : on ? "#fff" : "#ffe9c2"} stroke="#120a0c" strokeWidth="1.1" opacity={w.past || on || ag ? 1 : 0.82} />; })}
''')
rep(''' + v3Tenda(327, 508, 1, 1) + v3Vulto(350, 594, 0.78) + v3Fogueira(293, 590, 0.7) }} />''',''' + v3Fogueira(283, 592, 0.55) + camps.slice().reverse().map((c) => v3Tenda(c.x, c.y + 8, c.key === thisMonth ? 0.5 : 0.34, c.key === thisMonth ? 1 : 0)).join("") + v3Vulto(eu.x, eu.y + 2, 0.42) }} />''')
corta('        {pts.map(([x, y], i) => { const c = stops[i]; if (!c) return null; const on','      </svg>\n      <V3Vida opt={{ w: 390, h: 844, cume: [203, 226]','''        {camps.map((c) => { const ag = c.key === thisMonth, k = c.lado * (ag ? 22 : 17), feito = c.goals.length > 0 && c.done === c.goals.length; return <text key={c.key} x={c.x + k} y={c.y + 6} textAnchor={c.lado > 0 ? "start" : "end"} fontSize={ag ? 15 : 13.5} fontWeight="700" fill={ag ? "#ffc46b" : feito ? "#a8e86a" : "#fff3dc"} stroke="#0d0912" strokeWidth="3.4" paintOrder="stroke" strokeLinejoin="round">{c.short.toLowerCase()}</text>; })}
''')
corta('      {pts.map(([x, y], i) => { const c = stops[i]; if (!c) return null; return <button','      <button className="nivel" style={{ top: 370','''      {camps.map((c) => <button key={c.key} className="a" style={{ left: c.lado > 0 ? c.x - 14 : c.x - 46, top: c.y - 20, width: 60, height: 44, zIndex: 3 }} aria-label={`Acampamento de ${c.name}: ${c.goals.length ? `${c.done} de ${c.goals.length} metas` : "sem metas"}`} onClick={() => onOpen(`m:${c.key}`)} />)}
''')
corta('      <button className="nivel" style={{ top: 553','      <section className="perg">','''      <button className="a" style={{ left: 2, top: 551, width: 40, height: 44, fontSize: 26, zIndex: 3, opacity: iS > 0 ? 1 : 0.3 }} disabled={iS <= 0} aria-label="Semana anterior" onClick={() => setSelK(stops[iS - 1].key)}>‹</button>
      <button className="nivel" style={{ top: 553, left: 40, width: 156, textAlign: "center", whiteSpace: "nowrap", zIndex: 3 }} onClick={() => onOpen(atual ? "week" : `w:${sel.key}`)}><b>Semana {sel.n}{atual ? ", agora" : ""}</b><span>{fmtDM(sel.ini || sel.key)} a {fmtDM(sel.end)}</span></button>
      <button className="a" style={{ left: 194, top: 551, width: 40, height: 44, fontSize: 26, zIndex: 3, opacity: iS < stops.length - 1 ? 1 : 0.3 }} disabled={iS >= stops.length - 1} aria-label="Próxima semana" onClick={() => setSelK(stops[iS + 1].key)}>›</button>
      <button className="lk a s" style={{ right: 14, top: 70, zIndex: 3 }} onClick={() => onOpen("daily")}>Hoje {dailyDone}/{dailyTotal}</button>
      <button className="lk a s" style={{ right: 14, top: 108, zIndex: 3 }} onClick={onList}>Lista</button>
''')
rep('function V3Placa({ top, n, t, w = 250,','function V3Placa({ top, n, t, w = 246,')
open(p,'w',encoding='utf-8').write(s); print('v83 ok')
