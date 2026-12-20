#!/usr/bin/env python3
"""v72 (aplicar sobre a v71):
- Caixa: todos os cartões entram nos valores (antes só o primeiro cartão contava na Fatura e no Livre hoje).
- Perfil: cabe na tela. A janela de status e os atributos ficam; árvore, evolução, números e níveis
  viram botões pequenos que abrem uma folha por cima (o mesmo padrão do Status). Tocar num atributo abre a folha dele.
- Objetivos: a montanha encolhe um pouco para a dica de baixo caber sem rolar."""
import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()

def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:120], s.count(a))
    s = s.replace(a, b)

H = 'env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)'

# ---------------- CAIXA: vários cartões ----------------
rep('''  if (card) {
    const sm = cardSummary(fin, card, today);''', '''  const mkFat = (card) => {
    const sm = cardSummary(fin, card, today);''')
rep('''    const proj = round2(open.total + ritmoCard * toClose);''', '''    const rc = round2(novas7.filter((e) => e.cardId === card.id).reduce((a, e) => a + e.amount, 0) / 7);
    const proj = round2(open.total + rc * toClose);''')
rep('''    fat = {
      card, show, isDue: !!due,''', '''    return {
      card, ritmo: rc, show, isDue: !!due,''')
i = s.index('    return {\n      card, ritmo: rc, show')
j = s.index('\n    };\n  }\n', i)
s = s[:j] + '\n    };\n  };\n  const fats = (fin.cards || []).map(mkFat);\n  fat = fats[0] || null;\n' + s[j + len('\n    };\n  }\n'):]
rep('''    const cardOwed = fat ? round2((fat.isDue ? fat.show.total : 0) + fat.open.total) : 0;''',
    '''    const cardOwed = round2(fats.reduce((a, x) => a + (x.isDue ? x.show.total : 0) + x.open.total, 0));''')
rep('''    c, ritmo, ritmoCard, fat, dt,''', '''    c, ritmo, ritmoCard, fat, fats, dt,''')

# bloco da fatura na tela do Caixa: com 2+ cartões mostra a soma e cada cartão numa linha
rep('''        {f ? (
          <Cx2Tile label={f.isDue''', '''        {m.fats.length > 1 ? (() => {
          const tot = round2(m.fats.reduce((a, x) => a + x.show.total, 0));
          const lim = m.fats.reduce((a, x) => a + (x.limit || 0), 0);
          const due = m.fats.some((x) => x.isDue);
          const late = m.fats.some((x) => x.isDue && x.show.overdue);
          return (
            <Cx2Tile label={`Faturas · ${m.fats.length} cartões`} onClick={() => go("fatura")}
              value={cx2Brl0(tot)} valueColor={late ? T.danger : due ? T.gold : T.text}
              sub={<>{m.fats.slice(0, 3).map((x) => <span key={x.card.id} style={{ display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{x.card.name} <b style={{ color: x.isDue ? (x.show.overdue ? T.danger : T.gold) : T.text }}>{cx2Brl0(x.show.total)}</b>{x.isDue ? (x.show.overdue ? " · atrasada" : ` · vence ${cx2Short(x.show.due)}`) : ""}</span>)}</>}
              bar={<Cx2Bar parts={[{ from: 0, to: lim ? (tot / lim) * 100 : 0, color: T.gold }]} />} />
          );
        })() : f ? (
          <Cx2Tile label={f.isDue''')

# detalhe da fatura: troca de cartão no topo
rep('''function Cx2Fatura({ m, fin, today }) {
  const f = m.fat;
  const [armed, setArmed] = useState(false);
  if (!f) return null;
  const s = f.show;
  return (
    <>
''', '''function Cx2Fatura({ m, fin, today }) {
  const [ci, setCi] = useState(0);
  const f = (m.fats && m.fats[ci]) || m.fat;
  const [armed, setArmed] = useState(false);
  if (!f) return null;
  const s = f.show;
  return (
    <>
      {m.fats && m.fats.length > 1 && (
        <div style={{ display: "flex", gap: 6, marginBottom: 12, overflowX: "auto" }}>
          {m.fats.map((x, k) => (
            <button key={x.card.id} onClick={() => { setCi(k); setArmed(false); }} aria-pressed={k === ci}
              style={{ flex: "1 0 auto", minHeight: 40, padding: "0 12px", background: k === ci ? "rgba(111,216,255,0.12)" : "none", border: `1px solid ${k === ci ? T.accent : T.border}`, color: k === ci ? T.text : T.muted, fontFamily: F.ui, fontWeight: 700, fontSize: 14, cursor: "pointer", whiteSpace: "nowrap" }}>
              {x.card.name} · {cx2Brl0(x.show.total)}
            </button>
          ))}
        </div>
      )}
''')
rep('''No seu ritmo ({cx2Brl0(m.ritmoCard)}/dia no cartão)''', '''No seu ritmo ({cx2Brl0(f.ritmo)}/dia neste cartão)''')

# inimigo: uma linha por cartão
rep('''        {f && f.isDue && <Cx2Row k={`Fatura a pagar (${monthShort(f.show.key)})`} v={brl(f.show.total)} />}
        {f && <Cx2Row k={`Fatura aberta (${monthShort(f.open.key)})`} v={brl(f.open.total)} />}
        {f && f.next.length > 0 && <Cx2Row k={`Parcelas até ${monthShort(f.next[f.next.length - 1].key)}`} v={brl(f.next.reduce((a, n) => a + n.total, 0))} />}''',
    '''        {(m.fats || []).map((f) => { const nm = m.fats.length > 1 ? ` · ${f.card.name}` : ""; return (
          <React.Fragment key={f.card.id}>
            {f.isDue && <Cx2Row k={`Fatura a pagar (${monthShort(f.show.key)})${nm}`} v={brl(f.show.total)} />}
            <Cx2Row k={`Fatura aberta (${monthShort(f.open.key)})${nm}`} v={brl(f.open.total)} />
            {f.next.length > 0 && <Cx2Row k={`Parcelas até ${monthShort(f.next[f.next.length - 1].key)}${nm}`} v={brl(f.next.reduce((a, n) => a + n.total, 0))} />}
          </React.Fragment>
        ); })}''')
rep('''  const dPct = m.peak > 0 ? Math.round(((m.peak - m.dt) / m.peak) * 100) : 0;
  const f = m.fat;
  return (''', '''  const dPct = m.peak > 0 ? Math.round(((m.peak - m.dt) / m.peak) * 100) : 0;
  return (''')

# ---------------- PERFIL: sem rolagem ----------------
# a janela de status encolhe pela altura do celular (mesmo desenho)
rep('''<div ref={box} className="scene-box" style={{ position: "relative", marginBottom: 14 }}>''',
    '''<div ref={box} className="scene-box" style={{ position: "relative", marginBottom: 8, marginLeft: "auto", marginRight: "auto", width: `min(100%, calc((100dvh - 318px - ''' + H + ''') * 0.5417))` }}>''')

# atributo tocado abre numa folha
rep('function AttrSheet({ state }) {', '''function AttrBox({ sheet, a, onClose, children }) {
  if (sheet) return <MapSheet title={null} onClose={onClose} backLabel="Fechar">{children}</MapSheet>;
  return <div data-pn="" style={{ marginTop: 10, padding: 12, border: `1px solid ${T.border}`, background: T.panel2 }}>{children}</div>;
}
function AttrSheet({ state, sheet }) {''')
rep('''      {a ? (
        <div data-pn="" style={{ marginTop: 10, padding: 12, border: `1px solid ${T.border}`, background: T.panel2 }}>''',
    '''      {a ? (
        <AttrBox sheet={sheet} a={a} onClose={() => setSel(null)}>''')
rep('''        </div>
      ) : (
        <div style={{ fontSize: 12, color: T.muted, textAlign: "center", marginTop: 6 }}>Toque num atributo para ver o que ele mede e de onde vêm os pontos. 100 pontos = 1 nível.</div>''',
    '''        </AttrBox>
      ) : sheet ? null : (
        <div style={{ fontSize: 12, color: T.muted, textAlign: "center", marginTop: 6 }}>Toque num atributo para ver o que ele mede e de onde vêm os pontos. 100 pontos = 1 nível.</div>''')

# a aba Perfil
rep('''function ProfileTab({ state, lvl,''', '''function ProfileTab({ sheet, setSheet, state, lvl,''')
i = s.index('''      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 4 }}>
        <button onClick={() => setSettings(true)} aria-label="Abrir ajustes"''')
j = s.index('      <LevelPath lvl={lvl} xp={state.xp} />\n    </>', i) + len('      <LevelPath lvl={lvl} xp={state.xp} />\n')
s = s[:i] + '''      <HunterChamber state={state} lvl={lvl} rank={rank} title={title} into={into} need={need} />
      <AttrSheet state={state} sheet />
      <div style={{ display: "flex", gap: 5, marginTop: 8 }}>
        {[["tree", "🌳", "Árvore"], ["evo", "⛓", "Evolução"], ["stats", "📊", "Números"], ["levels", "▲", "Níveis"], ["cfg", "⚙", "Ajustes"]].map(([id, ic, lb]) => (
          <button key={id} onClick={() => (id === "cfg" ? setSettings(true) : setSheet(id))} aria-label={lb}
            style={{ flex: "1 1 auto", minWidth: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 3, height: 30, padding: "0 4px", background: "transparent", border: `1px solid ${T.border}`, color: T.muted, fontFamily: F.ui, fontSize: 11.5, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", overflow: "hidden" }}>
            <span aria-hidden="true" style={{ fontSize: 12 }}>{ic}</span><span>{lb}</span>
          </button>
        ))}
      </div>

      {sheet === "tree" && <MapSheet title={null} onClose={() => setSheet(null)} backLabel="Fechar"><TreeStages state={state} /></MapSheet>}
      {sheet === "evo" && (
        <MapSheet title={null} onClose={() => setSheet(null)} backLabel="Fechar">
          <EvolutionPanel state={state} onUnlock={onUnlock} onStartQuest={onStartQuest} onChooseClass={onChooseClass} onSummon={onSummon} onRenameFinal={onRenameFinal} />
        </MapSheet>
      )}
      {sheet === "stats" && (
        <MapSheet title={null} onClose={() => setSheet(null)} backLabel="Fechar">
          <Section title="Estatísticas">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 }}>
              {stats.map(([label, value, color]) => (
                <Stat key={label} label={label} value={value} color={color || undefined} />
              ))}
            </div>
          </Section>
        </MapSheet>
      )}
      {sheet === "levels" && <MapSheet title={null} onClose={() => setSheet(null)} backLabel="Fechar"><LevelPath lvl={lvl} xp={state.xp} /></MapSheet>}
''' + s[j:]

# App: qual folha do Perfil está aberta (o "Abrir a árvore" do Status abre direto a folha da árvore)
rep('  const [dock, setDock] = useState(null);', '  const [dock, setDock] = useState(null);\n  const [pSheet, setPSheet] = useState(null);')
rep('''          onOpenTree={() => { setTab("profile"); setTimeout(() => { const el = document.getElementById("arvore"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 350); }}''',
    '''          onOpenTree={() => { setTab("profile"); setPSheet("tree"); }}''', 2)
rep('''          <ProfileTab
            state={state}''', '''          <ProfileTab
            sheet={pSheet}
            setSheet={setPSheet}
            state={state}''')

# ---------------- OBJETIVOS: a montanha cabe com a dica ----------------
rep('''width: "min(100%, calc((100vh - 270px) * 0.609))"''', '''width: `min(100%, calc((100dvh - 300px - ''' + H + ''') * 0.609))`''')

# ---------------- LOJA: a cena cabe em telas mais baixas ----------------
rep('''<div style={{ position: "relative", width: "100%", aspectRatio: `390 / ${H}`,''',
    '''<div style={{ position: "relative", width: `min(100%, calc((100dvh - 160px - ''' + H + ''') * ${(390 / H).toFixed(4)}))`, margin: "0 auto", aspectRatio: `390 / ${H}`,''')

open(p, 'w', encoding='utf-8').write(s)
print('ok', len(s))
