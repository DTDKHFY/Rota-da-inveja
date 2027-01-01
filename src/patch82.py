"""v82 (sobre a v81): planilha do trade, uma linha por dia útil de 2027, ligada ao diário de operações."""
import sys,os
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:100],s.count(a)); s=s.replace(a,b)
novo=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'planilha-v82.jsx'),encoding='utf-8').read()
rep('function TradingTab({ trading, trd, today }) {',novo+'function TradingTab({ trading, trd, today }) {')
rep('  const [del, setDel] = useState(null);\n  const M = (v) => tdMoney(v, t.moeda);','  const [del, setDel] = useState(null);\n  const [plan, setPlan] = useState(false);\n  const M = (v) => tdMoney(v, t.moeda);')
rep('      <button onClick={() => setForm(form === "op" ? null : "op")}','''      <button onClick={() => setPlan(true)} style={{ width: "100%", minHeight: 52, marginTop: 12, background: T.panel, border: `1px solid ${T.accent}`, color: T.accentSoft, fontFamily: F.ui, fontSize: 16.5, fontWeight: 700, cursor: "pointer" }}>Abrir a planilha de 2027</button>
      {plan && <TdPlanilha t={t} trd={trd} today={today} onClose={() => setPlan(false)} />}
      <button onClick={() => setForm(form === "op" ? null : "op")}''')
rep('    remove: (kind, id) => trdUpdate(','    edit: (kind, id, item) => trdUpdate((t) => ({ ...t, [kind]: t[kind].map((x) => (x.id === id ? { ...x, ...item } : x)) })),\n    remove: (kind, id) => trdUpdate(')
# operação lançada só em R também conta no acerto e nos stops do dia
rep('const res = (o) => Number(o.res) || 0;\n  const sumV','const res = (o) => Number(o.res) || 0;\n  const sinal = (o) => res(o) || Number(o.r) || 0;\n  const sumV')
rep('o.date === today && res(o) < 0','o.date === today && sinal(o) < 0')
rep('const n = rs.length;\n  const avgW','const n = rs.length, nW = ops.filter((o) => sinal(o) > 0).length, nL = ops.filter((o) => sinal(o) < 0).length;\n  const avgW')
rep('saldoAgora, n, wins: wins.length, losses: losses.length,','saldoAgora, n, wins: nW, losses: nL,')
rep('acerto: n ? wins.length / n : null','acerto: n ? nW / n : null')
open(p,'w',encoding='utf-8').write(s); print('v82 ok')
