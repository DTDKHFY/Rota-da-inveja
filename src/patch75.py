#!/usr/bin/env python3
"""v75 (aplicar sobre a v74): a montanha continua sendo a tela de Objetivos, mas tudo nela tem nome.
Placas de madeira com o nome do mês, da semana e do fim da rota; os objetivos finais escritos no cume,
na cor da bandeira de cada um; embaixo, um pergaminho com a próxima meta da semana."""
import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:120], s.count(a))
    s = s.replace(a, b)
def cut(a, b, new):
    global s
    assert s.count(a) == 1, (a[:100], s.count(a))
    i = s.index(a); j = s.index(b, i)
    s = s[:i] + new + s[j:]

rep('function RouteMap({ state, nfDays,', r'''/* linha de meta: quadrado marca, texto abre a ficha */
function ObjRow({ g, link, color, onToggle, onOpen, locked }) {
  return (
    <div style={{ display: "flex", alignItems: "stretch", minHeight: 56, borderTop: `1px solid ${T.border}77` }}>
      {locked ? <span aria-hidden="true" style={{ flex: "0 0 40px", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ width: 8, height: 8, borderRadius: "50%", background: T.muted, opacity: 0.6 }} /></span> : (
        <button onClick={onToggle} aria-pressed={!!g.done} aria-label={`${g.done ? "Desmarcar" : "Concluir"}: ${g.title}`}
          style={{ flex: "0 0 44px", background: "none", border: "none", padding: 0, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ width: 25, height: 25, boxSizing: "border-box", border: `2px solid ${g.done ? T.accent : T.muted}`, background: g.done ? T.accent : "transparent", color: T.onAccent || "#04121f", fontSize: 16, fontWeight: 700, lineHeight: "21px", textAlign: "center" }}>{g.done ? "✓" : ""}</span>
        </button>
      )}
      <button onClick={onOpen} aria-label={`Abrir: ${g.title}`} style={{ flex: 1, minWidth: 0, background: "none", border: "none", padding: "6px 4px 6px 4px", textAlign: "left", cursor: "pointer", fontFamily: F.ui, color: T.text, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <span style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", fontSize: 14.5, fontWeight: 600, lineHeight: 1.22, color: g.done ? T.muted : T.text, textDecoration: g.done ? "line-through" : "none" }}>{g.title}</span>
        {link && <span style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 2, fontSize: 12, color: T.muted, minWidth: 0 }}>
          <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: "50%", background: color, flex: "none" }} />
          <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{link.title}</span>
        </span>}
      </button>
      <span aria-hidden="true" style={{ alignSelf: "center", padding: "0 8px 0 2px", color: T.muted, fontSize: 18 }}>›</span>
    </div>
  );
}
/* placa de madeira presa na cena */
function MapSign({ style, onClick, label, a, b, bar, right }) {
  return (
    <button onClick={onClick} aria-label={label} style={{ position: "absolute", boxSizing: "border-box", padding: "3px 7px 4px", background: "linear-gradient(180deg, #6b4526, #432a15)", border: "1px solid #9a6d3e", borderLeft: bar && !right ? `4px solid ${bar}` : "1px solid #9a6d3e", borderRight: bar && right ? `4px solid ${bar}` : "1px solid #9a6d3e", boxShadow: "0 3px 8px rgba(0,0,0,.45)", color: "#fff0d2", fontFamily: F.ui, textAlign: right ? "right" : "left", lineHeight: 1.14, cursor: "pointer", ...style }}>
      <span style={{ display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden", fontSize: 12, fontWeight: 700 }}>{a}</span>
      <span style={{ display: "block", fontSize: 11.5, color: "#e6c896", whiteSpace: "nowrap" }}>{b}</span>
    </button>
  );
}
function RouteMap({ state, nfDays,''')

A = '''  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "4px 0 8px" }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: T.text }}>
            Rota {rpP}%'''
cut(A, '      {open === "week" && (', r'''  const linkOf = (g) => (g.goalId ? finals.find((f) => f.id === g.goalId) : null);
  const gOpen = open && open.startsWith("g:") ? open.split(":") : null;
  const gKey = gOpen ? gOpen[1] : null;
  const gSel = gOpen ? (state[gKey] || []).find((g) => String(g.id) === gOpen[2]) : null;
  const nextG = wl.find((g) => !g.done) || null;
  const many = months.length > 6;
  const fits = (i) => !many || i === ci || i === ci + 1;
  const act = { minHeight: 46, border: `1px solid ${T.border}`, background: T.panel, color: T.text, fontFamily: F.ui, fontSize: 14, fontWeight: 700, cursor: "pointer", padding: "0 6px", whiteSpace: "nowrap" };
  return (
    <div style={{ marginTop: 6 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, height: 34, marginBottom: 6 }}>
        <div style={{ flex: 1, minWidth: 0, fontSize: 14, color: T.muted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          <b style={{ color: T.text }}>Rota {rpP}%</b> com {tpP}% do tempo: <b style={{ color: gap >= 0 ? T.good : T.danger }}>{gap > 0 ? "adiantado" : gap < 0 ? "atrasado" : "no ritmo"}</b>
        </div>
        <button onClick={onList} style={{ background: "none", border: `1px solid ${T.border}`, color: T.accentSoft, height: 32, padding: "0 10px", fontSize: 13, cursor: "pointer", fontFamily: F.ui }}>☰ Lista</button>
      </div>
      <div style={{ position: "relative" }}>
        <MapScene params={params}>
          {camps.map((c) => (
            <button key={`h${c.key}`} className="mp-hot" onClick={() => setOpen(`m:${c.key}`)} aria-label={`Abrir ${c.name}`} style={{ ...pct(c.x, c.y - 10), width: "12%", height: months.length > 8 ? "6.8%" : "8%" }} />
          ))}
          <button className="mp-hot" onClick={() => setOpen("week")} aria-label="Abrir as metas desta semana" style={{ ...pct(torch.x, torch.y), width: "12%", height: "7.5%" }} />
          <button className="mp-hot" onClick={() => setOpen("gate")} aria-label="Abrir o fim da rota" style={{ ...pct(lay.gate.x, lay.gate.y - 6), width: "14%", height: "7%" }} />
          <button className="mp-hot" onClick={() => setOpen("cume")} aria-label="Abrir os objetivos do cume" style={{ ...pct(195, 88), width: "26%", height: "16%" }} />
          {camps.map((c, i) => (
            <MapSign key={c.key} label={`Metas de ${c.name}`} onClick={() => setOpen(`m:${c.key}`)} a={fits(i) ? c.name : c.short} b={fits(i) ? (c.goals.length ? `${c.done} de ${c.goals.length}` : "sem metas") : null}
              style={{ top: `${(c.y / 640) * 100}%`, transform: "translateY(-72%)", ...(c.left ? { right: `min(${((390 - c.x + 22) / 390) * 100}%, calc(100% - ${fits(i) ? 77 : 40}px))` } : { left: `${((c.x + 24) / 390) * 100}%` }), ...(many && !fits(i) ? { padding: "1px 5px 0" } : {}) }} />
          ))}
          <MapSign label="Metas desta semana" onClick={() => setOpen("week")} a="Esta semana" b={`${wDone} de ${wl.length} metas`} bar="#ffb02e" right={!chipRight}
            style={{ top: `${(Math.min(torch.y, 612) / 640) * 100}%`, transform: "translateY(-60%)", whiteSpace: "nowrap", ...(chipRight ? { left: `${((torch.x + 30) / 390) * 100}%` } : { right: `${((390 - torch.x + 34) / 390) * 100}%` }) }} />
          <MapSign label="Fim da rota" onClick={() => setOpen("gate")} a="Fim da rota" b={`${fmtDM(state.deadline)}, ${daysLeft} dias`} bar="#facc15"
            style={{ left: `${((lay.gate.x + 34) / 390) * 100}%`, top: `${(lay.gate.y / 640) * 100}%`, transform: "translateY(-40%)", whiteSpace: "nowrap" }} />
          {toast && <div role="status" className="mp-rise" style={{ position: "absolute", left: "4%", right: "4%", bottom: "2%", background: T.accent, color: T.onAccent, padding: "9px 10px", fontSize: 14, fontWeight: 700, textAlign: "center" }}>{toast}</div>}
        </MapScene>
        {[0, 1].map((side) => (
          <div key={side} style={{ position: "absolute", top: 6, [side ? "right" : "left"]: 2, width: "36.5%", display: "flex", flexDirection: "column", alignItems: side ? "flex-end" : "flex-start", gap: 5, pointerEvents: "none" }}>
            {finals.slice(0, 4).filter((f, i) => i % 2 === side).map((f) => {
              const st = finalStatus(f, today, state.deadline);
              return <MapSign key={f.id} label={`Objetivo final: ${f.title}`} onClick={() => setOpen(`f:${f.id}`)} a={f.title} b={f.done ? "feito" : st.overdue ? "vencido" : `faltam ${st.left} dias`} bar={flagCol(f)} right={!!side} style={{ position: "static", maxWidth: "100%", pointerEvents: "auto" }} />;
            })}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "stretch", minHeight: 58, marginTop: 8, background: "linear-gradient(180deg, #ecdcb0, #d3bc84)", color: "#2c1c0c", boxShadow: "0 3px 10px rgba(0,0,0,.4)" }}>
        {nextG ? (<>
          <button onClick={() => { toggleItem("weeklies", nextG.id); }} aria-label={`Concluir: ${nextG.title}`} style={{ flex: "0 0 50px", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}><span style={{ width: 25, height: 25, boxSizing: "border-box", border: "2px solid #6b4526" }} /></button>
          <button onClick={() => setOpen(`g:weeklies:${nextG.id}`)} style={{ flex: 1, minWidth: 0, background: "none", border: "none", cursor: "pointer", textAlign: "left", padding: "6px 10px 6px 0", color: "inherit", fontFamily: F.ui }}>
            <span style={{ display: "block", fontSize: 12, color: "#6b4526", fontWeight: 600 }}>Próxima meta da semana</span>
            <span style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", fontSize: 14, fontWeight: 700, lineHeight: 1.2 }}>{nextG.title}</span>
          </button>
        </>) : <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14.5, fontWeight: 700 }}>{wl.length ? "Semana cumprida" : "Nenhuma meta nesta semana"}</div>}
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
        <button onClick={() => setOpen("week")} style={{ ...act, flex: 1.2 }}>Ver a semana</button>
        <button onClick={() => setOpen("daily")} style={{ ...act, flex: 1 }}>Hoje {dailyDone}/{dailyTotal}</button>
        <button onClick={() => setOpen("new")} style={{ ...btnPrimary, flex: 1, minHeight: 46, padding: "0 6px", fontSize: 14.5 }}>+ Nova</button>
      </div>
      {gSel && (
        <MapSheet title={gKey === "monthlies" ? "Meta do mês" : gKey === "weekPlan" ? "Meta planejada" : "Meta da semana"} color={linkOf(gSel) ? flagCol(linkOf(gSel)) : T.accent} onClose={() => setOpen(null)} backLabel="Fechar">
          <div style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.3 }}>{gSel.title}</div>
          {linkOf(gSel) && <div style={{ fontSize: 13.5, color: T.muted, marginTop: 6 }}>Leva a: <span style={{ color: T.text }}>{linkOf(gSel).title}</span></div>}
          <div style={{ fontSize: 13.5, color: T.muted, marginTop: 4 }}>Vale {goalXP(gSel, false)} XP{goalTags(gSel) ? `, em ${goalTags(gSel)}` : ""}</div>
          {gSel.ifThen && <div style={{ fontSize: 13.5, color: T.accentSoft, marginTop: 4 }}>{gSel.ifThen}</div>}
          {gSel.obs && <div style={{ fontSize: 14.5, lineHeight: 1.5, marginTop: 12, paddingTop: 12, borderTop: `1px solid ${T.border}` }}>{gSel.obs.split(/ (?=(?:Como|Por quê): )/).map((t, k) => <p key={k} style={{ margin: "0 0 8px" }}>{t}</p>)}</div>}
          {gKey !== "weekPlan" && !(gKey === "monthlies" && (gSel.month || thisMonth) > thisMonth) && <button onClick={() => { toggleItem(gKey, gSel.id); setOpen(null); }} style={{ ...btnPrimary, width: "100%", minHeight: 48, marginTop: 10 }}>{gSel.done ? "Desmarcar" : "Marcar como feita"}</button>}
          {gKey !== "weekPlan" && <details style={{ marginTop: 12 }}><summary style={{ fontSize: 13.5, color: T.muted, cursor: "pointer", padding: "6px 0" }}>Editar observação ou apagar</summary>
            <MapGoalRow g={gSel} finals={finals} onToggle={() => toggleItem(gKey, gSel.id)} onRemove={() => { removeItem(gKey, gSel.id); setOpen(null); }} onObs={fx && fx.setObs ? (t) => fx.setObs(gKey, gSel.id, t) : null} />
          </details>}
        </MapSheet>
      )}
''')

# as fichas da semana e do mês usam a linha limpa: marca no quadrado, texto abre a meta
rep('''wl.map((g) => <MapGoalRow key={g.id} g={g} finals={finals} onToggle={() => toggleItem("weeklies", g.id)} onRemove={() => removeItem("weeklies", g.id)} onObs={fx && fx.setObs ? (t) => fx.setObs("weeklies", g.id, t) : null} />)''',
    '''wl.map((g) => <ObjRow key={g.id} g={g} link={linkOf(g)} color={linkOf(g) ? flagCol(linkOf(g)) : T.muted} onToggle={() => toggleItem("weeklies", g.id)} onOpen={() => setOpen(`g:weeklies:${g.id}`)} />)''')
rep('''selMonth.goals.map((g) => <MapGoalRow key={g.id} g={g} finals={finals} onToggle={() => toggleItem("monthlies", g.id)} onRemove={() => removeItem("monthlies", g.id)} onObs={fx && fx.setObs ? (t) => fx.setObs("monthlies", g.id, t) : null} />)''',
    '''selMonth.goals.map((g) => <ObjRow key={g.id} g={g} link={linkOf(g)} color={linkOf(g) ? flagCol(linkOf(g)) : T.muted} locked={selMonth.key > thisMonth} onToggle={() => toggleItem("monthlies", g.id)} onOpen={() => setOpen(`g:monthlies:${g.id}`)} />)''')
rep('* 0.609))`, minWidth: 260,', '* 0.609))`, minWidth: 180,')
rep('calc((100dvh - 300px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)) * 0.609)', 'calc((100dvh - 324px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)) * 0.609)')
# sem missões fixas: o quadro some e o clima da árvore passa a olhar só as metas
rep('''  const avg = items.length ? items.reduce((a, i) => a + i.count, 0) / items.length : 0;
  const missing =''', '''  if (!items.length) return <button onClick={startEdit} style={{ background: "none", border: "none", color: T.muted, fontFamily: F.ui, fontSize: 13, padding: "12px 0", cursor: "pointer" }}>+ Criar missão fixa</button>;
  const avg = items.length ? items.reduce((a, i) => a + i.count, 0) / items.length : 0;
  const missing =''')
rep('''  return Math.max(0, Math.min(1, goals * 0.5 + mins * 0.5));''', '''  return Math.max(0, Math.min(1, items.length ? goals * 0.5 + mins * 0.5 : goals));''')
open(p, 'w', encoding='utf-8').write(s)
print('ok', len(s))
