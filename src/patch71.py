#!/usr/bin/env python3
"""v71: Status volta a ser a cena (v69) e cabe na tela.
A cena encolhe pela altura do celular (sem mudar o desenho), e o que ficava
embaixo (árvore, NoFap, revisões, registro) vira uma fileira de botões pequenos
que abrem uma folha por cima. Aplicar sobre o código da v69."""
import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()

def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:100], s.count(a))
    s = s.replace(a, b)

# 1. o cartão da árvore pode aparecer sem o título de seção (dentro da folha)
rep('function TreeCard({ state, onOpen }) {', '''function TreeBare({ children }) { return <div>{children}</div>; }
function TreeSection({ children }) { return <Section title="Árvore do Renascimento">{children}</Section>; }
function TreeCard({ state, onOpen, bare }) {''')
rep('''  return (
    <Section title="Árvore do Renascimento">
      {grew && (''', '''  const Wrap = bare ? TreeBare : TreeSection;
  return (
    <Wrap>
      {grew && (''')
i = s.index('function TreeCard({ state, onOpen, bare }) {')
j = s.index('\nfunction ', i + 10)
seg = s[i:j]
k = seg.rindex('</Section>')
seg = seg[:k] + '</Wrap>' + seg[k + len('</Section>'):]
s = s[:i] + seg + s[j:]

# 2. a cena encolhe pela altura da tela (mesma proporção, nada muda no desenho)
rep('''    <div ref={box} className="scene-box" style={{ margin: "14px 14px 10px", position: "relative", zIndex: 1 }}>''',
    '''    <div ref={box} className="scene-box" style={{ margin: "10px auto 6px", width: "min(calc(100% - 28px), calc((100dvh - 300px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)) * 0.65))", position: "relative", zIndex: 1 }}>''')

# 3. fileira de botões pequenos + folhas
DOCK = r'''/* fileira de botões pequenos sob a cena: cada um abre uma folha por cima */
function StatusDock({ state, nfDays, open, setOpen, review, onReview, onOpenTree, onStartNoFap, onRelapse }) {
  const [confirm, setConfirm] = useState(false);
  const st = treeStageInfo(state);
  const hist = state.history || [];
  const close = () => { setOpen(null); setConfirm(false); };
  const chip = (id, icon, label, value, hot) => (
    <button key={id} onClick={() => setOpen(id)} aria-label={`${label || ({ tree: "Árvore", nofap: "NoFap" })[id]}${value ? `: ${value}` : ""}`}
      style={{ flex: "1 1 auto", minWidth: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 3, height: 30, padding: "0 5px",
        background: hot ? "rgba(255,201,92,.10)" : "transparent", border: `1px solid ${hot ? T.gold : T.border}`, color: hot ? T.gold : T.muted,
        fontFamily: F.ui, fontSize: 11.5, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", overflow: "hidden",
        animation: hot ? "sectionPulse 2.4s ease-in-out infinite" : "none", ["--glow"]: `${T.gold}55` }}>
      <span aria-hidden="true" style={{ fontSize: 12 }}>{icon}</span>
      {label && <span>{label}</span>}
      {value != null && <span style={{ color: hot ? T.gold : T.text }}>{value}</span>}
    </button>
  );
  return (
    <>
      <div style={{ display: "flex", gap: 5, padding: "0 14px", width: "min(100%, calc((100dvh - 300px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)) * 0.65 + 28px))", margin: "0 auto", boxSizing: "border-box", position: "relative", zIndex: 1 }}>
        {chip("tree", "🌳", null, `${st.i + 1}/${TREE_STAGES.length}`)}
        {chip("nofap", "🔥", null, `${state.nofap && state.nofap.active ? nfDays : 0} d`)}
        {chip("rev", "📜", "Revisão", review ? "!" : null, !!review)}
        {chip("log", "📋", "Registro", null)}
      </div>

      {open === "tree" && (
        <MapSheet title="Árvore do Renascimento" kicker={`ESTÁGIO ${st.i + 1}/${TREE_STAGES.length}`} color="#5eead4" onClose={close} backLabel="Fechar">
          <TreeCard state={state} bare onOpen={() => { close(); onOpenTree(); }} />
        </MapSheet>
      )}

      {open === "nofap" && (
        <MapSheet title="Sequência NoFap" kicker="FOGUEIRA" color="#ffb02e" onClose={close} backLabel="Fechar">
          {!state.nofap.active ? (
            <div style={{ textAlign: "center", padding: "6px 0 2px" }}>
              <div style={{ color: T.muted, fontSize: 13, marginBottom: 10 }}>A rota exige controle absoluto.</div>
              <button onClick={onStartNoFap} style={btnPrimary}>Iniciar sequência</button>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ textAlign: "center", minWidth: 84 }}>
                <div style={{ fontSize: 44, fontWeight: 700, color: T.text, textShadow: `0 0 16px ${T.glow}`, fontFamily: F.display, lineHeight: 1 }}>{nfDays}</div>
                <div style={{ fontSize: 12, color: T.muted }}>dias</div>
              </div>
              <div style={{ flex: 1, fontSize: 12, color: T.muted, lineHeight: 1.6 }}>
                Vitórias totais: <span style={{ color: T.good }}>{state.nofap.wins || 0} dias</span><br />
                Recorde de sequência: <span style={{ color: T.gold }}>{Math.max(state.nofap.best, nfDays)} dias</span><br />
                Bônus a cada 7 dias: +{NOFAP_WEEK_XP} XP, +{NOFAP_WEEK_COINS} 🪙<br />
                Recaída: <span style={{ color: T.danger }}>−{relapseCost(state)} XP</span> · vitórias e moedas ficam
              </div>
              <div>
                {!confirm ? (
                  <button onClick={() => setConfirm(true)} style={btnDanger}>Recaída</button>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <button onClick={() => { onRelapse(); setConfirm(false); }} style={{ ...btnDanger, background: T.danger, color: "#fff" }}>Confirmar ☠</button>
                    <button onClick={() => setConfirm(false)} style={{ ...btnDanger, borderColor: T.muted, color: T.muted }}>Cancelar</button>
                  </div>
                )}
              </div>
            </div>
          )}
        </MapSheet>
      )}

      {open === "rev" && (
        <MapSheet title="Revisões" kicker="DOMINGO" color={T.gold} onClose={close} backLabel="Fechar">
          {review && (
            <button onClick={() => { close(); onReview(); }} style={{ ...btnPrimary, width: "100%", marginBottom: 12, background: T.gold, borderColor: T.gold, color: "#1a1204" }}>
              📜 Fazer a revisão de domingo · +{REVIEW_XP} XP
            </button>
          )}
          <ReviewHistory reviews={state.reviews} />
        </MapSheet>
      )}

      {open === "log" && (
        <MapSheet title="Registro" kicker="HISTÓRICO" color={T.accent} onClose={close} backLabel="Fechar">
          {hist.length === 0 && <Empty text="Nada registrado ainda. Adicione metas e comece a rota." />}
          {hist.map((h, i) => (
            <div key={i} style={{ display: "flex", gap: 8, padding: "7px 0", borderBottom: `1px solid ${T.border}66`, fontSize: 13 }}>
              <span style={{ fontFamily: F.ui, fontSize: 10, color: T.muted, minWidth: 40, paddingTop: 2 }}>{fmtDM(h.date)}</span>
              <span style={{ flex: 1, color: h.type === "penalty" || h.type === "leveldown" ? T.bad : h.type === "levelup" ? T.gold : h.type === "shop" ? T.coin : T.text }}>
                {h.type === "penalty" && "☠ "}{h.type === "levelup" && "▲ "}{h.type === "leveldown" && "▼ "}{h.text}
              </span>
              {h.xp !== 0 && <span style={{ fontFamily: F.ui, fontSize: 11, color: h.xp > 0 ? T.good : T.danger }}>{h.xp > 0 ? "+" : ""}{h.xp}</span>}
              {!!h.coins && <span style={{ fontFamily: F.ui, fontSize: 11, color: h.coins > 0 ? T.coin : T.muted, whiteSpace: "nowrap" }}>{h.coins > 0 ? "+" : ""}{h.coins} 🪙</span>}
            </div>
          ))}
        </MapSheet>
      )}
    </>
  );
}

'''
rep('function CampScene({', DOCK + 'function CampScene({')

# 4. App: estado da folha aberta
rep('  const [bookOpen, setBookOpen] = useState(false);', '  const [bookOpen, setBookOpen] = useState(false);\n  const [dock, setDock] = useState(null);')

# 5. App: a faixa grande da revisão sai (vira o botão dourado "Revisão" que pulsa)
i = s.index('      {tab === "dash" && reviewPending(state) && (')
j = s.index('      {reviewOpen && reviewPending(state) && (')
s = s[:i] + s[j:]

# 6. App: a fogueira abre a folha do NoFap; a fileira vem logo abaixo da cena
rep('''          onNoFap={() => { const el = document.getElementById("nofap"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }}
          onShop={() => setTab("shop")} />
      )}''', '''          onNoFap={() => setDock("nofap")}
          onShop={() => setTab("shop")} />
      )}
      {tab === "dash" && (
        <StatusDock state={state} nfDays={nfDays} open={dock} setOpen={setDock}
          review={reviewPending(state)} onReview={() => setReviewOpen(true)}
          onOpenTree={() => { setTab("profile"); setTimeout(() => { const el = document.getElementById("arvore"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 350); }}
          onStartNoFap={startNoFap} onRelapse={relapse} />
      )}''')

# 7. o bloco antigo de baixo (árvore, NoFap, revisões, registro) sai da aba Status
i = s.index('        {tab === "dash" && (\n          <>\n            <TreeCard state={state}')
end = s.index('\n        )}\n', s.index('<Section title="Registro">', i)) + len('\n        )}\n')
s = s[:i] + s[end:]

open(p, 'w', encoding='utf-8').write(s)
print('ok', len(s))
