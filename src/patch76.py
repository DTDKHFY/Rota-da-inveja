"""v76 (sobre a v75): Status, Perfil e Objetivos ganham as cenas do protótipo v3; árvore em 60 estágios. Caixa, Loja, Diário e regras não mudam."""
import sys,re,os
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a)); s=s.replace(a,b)
def corta(ini,fim,novo=''):
    global s
    assert s.count(ini)==1,(ini,s.count(ini)); i=s.index(ini); j=s.index(fim,i); s=s[:i]+novo+s[j:]
telas=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'telas-v76.jsx'),encoding='utf-8').read()
# App
corta('      {tab === "dash" && <AgendaStrip','      {tab === "dash" && (\n        <StatusDock','''      {tab === "dash" && (
        <StatusCena state={state} rank={rank} lvl={lvl} into={into} need={need} title={title} daysLeft={daysLeft} nfDays={nfDays}
          onDock={setDock} onReview={!!reviewPending(state)} onMark={markBlock} onToggle={(id) => toggleItem("weeklies", id)}
          onDaily={() => { setTab("goals"); setDailyReq(Date.now()); }} />
      )}
''')
rep('  return (\n    <div style={{ minHeight: "100vh", background: T.bg, color: T.text, fontFamily: F.ui, paddingBottom: 76,','''  const v3nav = { tabs, go: setTab, openScroll: () => setScrollOpen(true), openBook: () => setBookOpen(true), diary: diaryStatus(state, Date.now()) };
  return (
    <V3Nav.Provider value={v3nav}>
    <div style={{ minHeight: "100vh", background: T.bg, color: T.text, fontFamily: F.ui, paddingBottom: 76,''')
i=s.index('<V3Nav.Provider'); j=s.index('\n    </div>\n  );\n}\n',i); s=s[:j]+'\n    </div>\n    </V3Nav.Provider>\n  );\n}\n'+s[j+len('\n    </div>\n  );\n}\n'):]
# foto da semana guarda também o % da rota
rep('xp: s.xp, pts: CORE_ATTRS.map((a) => s.attrs[a] || 0) }]','xp: s.xp, pct: treeStageInfo(s).pct, pts: CORE_ATTRS.map((a) => s.attrs[a] || 0) }]')
# Status: ficam só as folhas do dock
i=s.index('function StatusDock('); a=s.index('      <div style={{ display: "flex", gap: 5, padding: "0 14px"',i); b=s.index('      {open === "tree" && (',a); s=s[:a]+s[b:]
i=s.index('function StatusDock('); a=s.index('  const chip = (id, icon',i); b=s.index('  return (\n    <>',a); s=s[:a]+s[b:]
# cenas antigas saem
def tira(nome,prox):
    global s
    i=s.index(f'function {nome}('); j=s.index(prox,i); s=s[:i]+s[j:]
    assert not re.search(r'<'+nome+r'\b',s),nome
tira('CampScene',s[s.index('\n}\n',s.index('function CampScene('))+3:][:60])
tira('AgendaStrip',s[s.index('\n}\n',s.index('function AgendaStrip('))+3:][:60])
# Perfil
corta('      <HunterChamber state={state}','      {sheet === "tree" && <MapSheet','''      <PerfilCena state={state} nfDays={nfDays} onAttr={() => setSheet("attrs")} onFolha={(id) => (id === "cfg" ? setSettings(true) : setSheet(id))} />
      {sheet === "attrs" && <MapSheet title="Atributos" onClose={() => setSheet(null)} backLabel="Fechar"><AttrSheet state={state} /></MapSheet>}

''')
tira('HunterChamber',s[s.index('\n}\n',s.index('function HunterChamber('))+3:][:60])
# Objetivos
rep('  const lay = mapLayout(months.length);\n','''  const S0 = weekStartKey(new Date(`${start}T12:00:00`)), curW = weekStartKey(now);
  const allW = [];
  for (let k = S0, n = 1; k <= state.deadline && n < 120; k = addDays(k, 7), n++) { const end = addDays(k, 6), m = (end < state.deadline ? end : state.deadline).slice(0, 7); allW.push({ kind: "w", key: k, n, end, mk: m, mes: MONTH_SHORT[Number(m.slice(5)) - 1].toLowerCase() }); }
  let stations = allW;
  if (allW.length > 11) {
    /* rota longa: as semanas de agora e as próximas, depois um ponto por mês */
    const base0 = curW < S0 ? S0 : curW;
    const near = allW.filter((w) => w.key >= addDays(base0, -7) && w.key <= addDays(base0, 28));
    const lim = near.length ? near[near.length - 1].mk : thisMonth;
    stations = [...near, ...months.filter((m) => m.key > lim).map((m) => ({ ...m, kind: "m", mk: m.key, mes: m.short.toLowerCase() }))].slice(0, 11);
  }
''')
rep('return { ...m, ...lay.camps[i], goals: gl,','return { ...m, goals: gl,')
i=s.index('function RouteMap(')
def dentro(ini,fim,novo=''):
    global s
    k=s.index('function RouteMap('); a=s.index(ini,k); b=s.index(fim,a); s=s[:a]+novo+s[b:]
dentro('  const ci = Math.max(','  const wl = state.weeklies;')
dentro('  const wx = treeWeather(state);','  const weekNo =','''  const stops = stations.map((w) => {
    if (w.kind === "m") return w;
    const cur = w.key === curW;
    return { ...w, cur, past: w.key < curW, goals: cur ? wl : (state.weekPlan || []).filter((g) => g.week === w.key) };
  });
''')
dentro('  const pct = (x, y) => ({','  const create = (when')
dentro('  const nextG = wl.find','  return (\n    <div style={{ marginTop: 6 }}>')
dentro('      <div style={{ display: "flex", alignItems: "center", gap: 8, height: 34','      {gSel && (','''      <MontanhaCena state={state} stops={stops} curW={curW} thisMonth={thisMonth} monthNome={MONTHS_PT[now.getMonth()]} mGoals={mGoals} dailyDone={dailyDone} dailyTotal={dailyTotal}
        onOpen={setOpen} onToggle={toggleItem} onList={onList} toast={toast} />
''')
dentro('      {selMonth && (\n','      {selMonth && (\n','''      {open && open.startsWith("w:") && (() => {
        const c = stops.find((x) => x.key === open.slice(2)); if (!c) return null;
        return (
          <MapSheet title={`Semana ${c.n}`} color={c.past ? "#22c55e" : "#9a6d3e"} onClose={() => setOpen(null)}>
            <div style={{ fontSize: 14, color: T.muted }}>De {fmtDM(c.key)} a {fmtDM(c.end)}{c.past ? ", já passou" : ""}</div>
            {c.goals.map((g) => <ObjRow key={g.id} g={g} link={linkOf(g)} color={linkOf(g) ? flagCol(linkOf(g)) : T.muted} locked onOpen={() => setOpen(`g:weekPlan:${g.id}`)} />)}
            {!c.goals.length && <div style={{ fontSize: 15, lineHeight: 1.45, marginTop: 12 }}>{c.past ? "Esta parte da trilha já ficou para trás." : "Ainda sem metas. Você escolhe até 3 no domingo em que ela começa."}</div>}
          </MapSheet>
        );
      })()}
''')
for n in ['MapScene','MapSign']: tira(n,s[s.index('\n}\n',s.index(f'function {n}('))+3:][:60])
rep('/* a aba Objetivos: mapa por padrão','__TELAS__\n/* a aba Objetivos: mapa por padrão'); s=s.replace('__TELAS__',telas)
open(p,'w',encoding='utf-8').write(s); print('v76 ok')
