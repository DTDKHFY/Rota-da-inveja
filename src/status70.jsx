/* ==================== STATUS NO MOLDE DO CAIXA (v70) ====================
   Uma tela só, no mesmo desenho do Caixa: 4 blocos que abrem o detalhe, a próxima ação,
   4 atalhos e um botão principal (o diário). A montanha, a árvore, o NoFap, as revisões e o
   registro continuam todos aqui, cada um dentro do seu bloco. */
function stPctTime(state, today) {
  const start = state.routeStart || today;
  if (start > today) return 0;
  const total = Math.max(1, daysBetween(start, state.deadline));
  return Math.max(0, Math.min(100, Math.round((daysBetween(start, today) / total) * 100)));
}

function StatusHome({ state, rank, lvl, into, need, title, daysLeft, nfDays, review, onReview, onDiary, onGoals, onShop, onOpenTree, onStartNoFap, onRelapse }) {
  const [open, setOpenRaw] = useState(null);
  const [confirm, setConfirm] = useState(false);
  /* o Voltar do celular fecha o detalhe, como no Caixa */
  useEffect(() => {
    if (!open) return undefined;
    let popped = false;
    try { window.history.pushState({ rbSt: 1 }, ""); } catch (e) { /* sem histórico */ }
    const onPop = () => { popped = true; setOpenRaw(null); };
    window.addEventListener("popstate", onPop);
    try { window.scrollTo(0, 0); } catch (e) { /* ignora */ }
    return () => { window.removeEventListener("popstate", onPop); if (!popped) { try { if (window.history.state && window.history.state.rbSt) window.history.back(); } catch (e) { /* ignora */ } } };
  }, [open]);
  const go = (k) => { setConfirm(false); setOpenRaw(k); };
  const back = () => setOpenRaw(null);

  const now = Date.now();
  const today = dayKey(new Date(now));
  const st = treeStageInfo(state);
  const tPct = stPctTime(state, today);
  const start = state.routeStart || today;
  const before = start > today;
  const day = before ? 0 : daysBetween(start, today) + 1;
  const pctXp = Math.min(100, Math.round((into / need) * 100));
  const hist = state.history || [];
  const ws = weekStartKey(new Date(now));
  const wk = hist.filter((x) => x.date >= ws && x.date <= today);
  const gain = wk.reduce((a, x) => a + Math.max(0, x.xp || 0), 0);
  const loss = wk.reduce((a, x) => a + Math.min(0, x.xp || 0), 0);
  const nf = state.nofap || {};
  const best = Math.max(nf.best || 0, nfDays);
  const grew = (() => { try { const v = localStorage.getItem("rb.tree.stage"); return v != null && st.i > Number(v); } catch (e) { return false; } })();
  const ds = diaryStatus(state, now);
  const weekGoals = (state.weekPlan || []).filter((g) => g.week === ws);
  const nextGoal = weekGoals.find((g) => !g.done);
  const hm = (ms) => { const m = Math.max(0, Math.round(ms / 60000)); return m >= 60 ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}` : `${m} min`; };

  /* próxima ação: revisão pendente > diário de hoje > meta da semana */
  const acao = review ? { t: "Revisão de domingo: a semana fechou", c: T.gold, b: "ABRIR", f: onReview }
    : !ds.notStarted && !ds.writtenToday ? { t: ds.late ? "Diário atrasado: escreva para parar a cobrança" : `Diário de hoje · faltam ${hm(ds.msLeft)}`, c: ds.late ? T.danger : T.gold, b: "ESCREVER", f: onDiary }
    : nextGoal ? { t: nextGoal.title, c: T.text, b: "VER", f: onGoals }
    : null;

  if (open) {
    const titles = { rota: "Rota", nivel: "Nível e registro", nofap: "NoFap", arvore: "Árvore", rev: "Revisões" };
    return (
      <div className="cx-rise" style={{ padding: "14px 14px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "2px 0 12px" }}>
          <button onClick={back} style={{ minHeight: 42, padding: "0 14px", background: "none", border: `1px solid ${T.border}`, color: T.accentSoft, fontFamily: F.ui, fontWeight: 700, fontSize: 14, letterSpacing: "0.08em", cursor: "pointer" }}>‹ VOLTAR</button>
          <span style={{ ...cxLbl, flex: 1, textAlign: "right" }}>{titles[open]}</span>
        </div>

        {open === "rota" && (<>
          <div style={{ margin: "0 -14px" }}>
            <CampScene state={state} rank={rank} lvl={lvl} into={into} need={need} title={title} daysLeft={daysLeft} nfDays={nfDays}
              onOpenTree={() => go("arvore")} onNoFap={() => go("nofap")} onShop={onShop} />
          </div>
          <Cx2Row k="Dia da rota" v={before ? `começa ${fmtDM(start)}` : `${day}`} />
          <Cx2Row k="Até o cume" v={`${daysLeft} dias · ${fmtDM(state.deadline)}`} />
          <Cx2Row k="Rota feita" v={`${st.pct}%`} vColor={T.gold} sub="vem dos marcos dos objetivos finais" />
          <Cx2Row k="Tempo usado" v={`${tPct}%`} vColor={st.pct < tPct ? T.danger : T.good} sub={st.pct < tPct ? `${tPct - st.pct} pontos atrás do tempo` : "no ritmo"} />
          <button onClick={onGoals} style={{ ...btnPrimary, width: "100%", marginTop: 12 }}>Abrir os objetivos</button>
        </>)}

        {open === "nivel" && (<>
          <div style={cx2Big(T.text)}>Nível {lvl}</div>
          <div style={{ fontSize: 14, color: T.muted, marginTop: 4 }}><span style={{ color: RANK_COLOR[rank], fontWeight: 700 }}>Rank {rank}</span> · 「{title}」</div>
          <Cx2Bar parts={[{ from: 0, to: pctXp, color: T.accent }]} />
          <Cx2Row k="XP para o próximo nível" v={`${into}/${need}`} />
          <Cx2Row k="Streak" v={`${state.streak || 0} 🔥`} />
          <Cx2Row k="Esta semana" v={`+${gain} XP`} vColor={gain > 0 ? T.good : T.muted} />
          <Cx2Row k="Penalidades da semana" v={`${loss} XP`} vColor={loss < 0 ? T.danger : T.muted} />
          <Cx2Row k="Moedas" v={`${state.coins} 🪙`} vColor={T.coin} />
          <div style={{ ...cxLbl, marginTop: 18, marginBottom: 4 }}>Registro</div>
          {hist.length === 0 && <Empty text="Nada registrado ainda." />}
          {hist.map((x, i) => (
            <div key={i} style={{ display: "flex", gap: 8, padding: "8px 0", borderTop: `1px solid ${T.border}55`, fontSize: 14 }}>
              <span style={{ ...cxMono, fontSize: 11.5, color: T.muted, minWidth: 42, paddingTop: 2 }}>{x.date.slice(8)}/{x.date.slice(5, 7)}</span>
              <span style={{ flex: 1, color: x.type === "penalty" || x.type === "leveldown" ? T.bad : x.type === "levelup" ? T.gold : x.type === "shop" ? T.coin : T.text }}>
                {x.type === "penalty" && "☠ "}{x.type === "levelup" && "▲ "}{x.type === "leveldown" && "▼ "}{x.text}
              </span>
              {x.xp !== 0 && x.xp != null && <span style={{ ...cxMono, fontSize: 12.5, color: x.xp > 0 ? T.good : T.danger }}>{x.xp > 0 ? "+" : ""}{x.xp}</span>}
            </div>
          ))}
        </>)}

        {open === "nofap" && (<>
          <div style={cx2Big(nf.active && nfDays > 0 ? T.text : T.muted)}>{nf.active ? `${nfDays} dia(s)` : "parado"}</div>
          <div style={{ fontSize: 14, color: T.muted, marginTop: 4 }}>{before ? `A sequência começa em ${fmtDM(nf.start || start)}.` : "A rota exige controle absoluto."}</div>
          {!nf.active ? (
            <button onClick={onStartNoFap} style={{ ...btnPrimary, width: "100%", marginTop: 14 }}>Iniciar sequência</button>
          ) : (<>
            <Cx2Row k="Recorde" v={`${best} dia(s)`} vColor={T.gold} />
            <Cx2Row k="Vitórias totais" v={`${nf.wins || 0} dia(s)`} vColor={T.good} />
            <Cx2Row k="Bônus" v={`+${NOFAP_WEEK_XP} XP, +${NOFAP_WEEK_COINS} 🪙`} sub="a cada 7 dias" />
            <Cx2Row k="Recaída" v={`−${relapseCost(state)} XP`} vColor={T.danger} sub="vitórias e moedas ficam" />
            {!confirm ? (
              <button onClick={() => setConfirm(true)} style={{ ...btnDanger, width: "100%", marginTop: 14, minHeight: 46 }}>Registrar recaída</button>
            ) : (
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <button onClick={() => { onRelapse(); back(); }} style={{ ...btnDanger, flex: 1, minHeight: 46, background: T.danger, color: "#fff" }}>Confirmar ☠</button>
                <button onClick={() => setConfirm(false)} style={{ ...btnDanger, flex: 1, minHeight: 46, borderColor: T.muted, color: T.muted }}>Cancelar</button>
              </div>
            )}
          </>)}
        </>)}

        {open === "arvore" && <TreeCard bare state={state} onOpen={onOpenTree} />}

        {open === "rev" && (<>
          {review && <button onClick={onReview} style={{ ...btnPrimary, width: "100%", marginBottom: 12 }}>📜 Fazer a revisão de domingo</button>}
          <ReviewHistory reviews={state.reviews} />
        </>)}
      </div>
    );
  }

  return (
    <div style={{ padding: "14px 14px 0", position: "relative", zIndex: 1 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <Cx2Tile label={before ? "Rota · começa" : `Rota · dia ${day}`} onClick={() => go("rota")}
          value={<>{daysLeft}<span style={{ fontSize: 15 }}> dias</span></>} valueColor={daysLeft <= 30 ? T.danger : T.text}
          sub={<>até o cume · {fmtDM(state.deadline)}<br />feito <b style={{ color: st.pct < tPct ? T.danger : T.gold }}>{st.pct}%</b> · tempo {tPct}%</>}
          bar={<Cx2Bar parts={[{ from: 0, to: st.pct, color: T.gold }, { from: st.pct, to: Math.max(st.pct, tPct), color: `${T.danger}aa` }]} />} />
        <Cx2Tile label={`Nível · rank ${rank}`} onClick={() => go("nivel")}
          value={<>{lvl}<span style={{ fontSize: 15 }}> · {into}/{need} XP</span></>} valueColor={T.accent}
          sub={<>semana <b style={{ color: gain > 0 ? T.good : T.muted }}>+{gain}</b>{loss < 0 ? <> · <b style={{ color: T.danger }}>{loss}</b></> : null}<br />streak {state.streak || 0} 🔥</>}
          bar={<Cx2Bar parts={[{ from: 0, to: pctXp, color: T.accent }]} />} />
        <Cx2Tile label="NoFap" onClick={() => go("nofap")}
          value={nf.active ? <>{nfDays}<span style={{ fontSize: 15 }}> dias</span></> : "—"} valueColor={nf.active && nfDays > 0 ? T.text : T.muted}
          sub={nf.active ? (before ? <>começa {fmtDM(nf.start || start)}<br />recorde {best}</> : <>recorde {best}<br />bônus a cada 7 dias</>) : "sequência parada"}
          bar={nf.active ? <Cx2Bar parts={[{ from: 0, to: nfDays > 0 ? ((((nfDays - 1) % 7) + 1) / 7) * 100 : 0, color: "#ff7a1a" }]} /> : null} />
        <Cx2Tile label={grew ? "Árvore · cresceu" : "Árvore"} onClick={() => go("arvore")}
          value={`${st.i + 1}/${TREE_STAGES.length}`} valueColor={T.gold}
          sub={<>{st.name}<br />próximo em {st.last ? "—" : `${st.nextAt}%`}</>}
          bar={<Cx2Bar parts={[{ from: 0, to: ((st.i + 1) / TREE_STAGES.length) * 100, color: T.gold }]} />} />
      </div>

      <div data-pn="" style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8, padding: "10px 12px", background: T.panel, border: `1px solid ${acao ? `${acao.c}88` : T.border}` }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={cxLbl}>Próxima ação</div>
          <div style={{ fontSize: 15.5, lineHeight: 1.25, marginTop: 2, color: acao ? acao.c : T.muted, fontWeight: 600, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {acao ? acao.t : before ? `A rota começa em ${fmtDM(start)}.` : "Nada pendente nesta semana."}
          </div>
        </div>
        {acao && <button onClick={acao.f}
          style={{ minHeight: 44, padding: "0 14px", background: "rgba(255,201,92,0.08)", border: `1px solid ${acao.c}`, color: acao.c, fontFamily: F.ui, fontWeight: 700, fontSize: 14, letterSpacing: "0.1em", cursor: "pointer", flex: "none" }}>{acao.b}</button>}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6, marginTop: 8 }}>
        {[["▲", "Registro", () => go("nivel")], ["📜", "Revisões", () => go("rev")], ["◎", "Objetivos", onGoals], ["🪙", `Loja · ${state.coins}`, onShop]].map(([ic, lb, f]) => (
          <button key={lb} onClick={f} style={{ minHeight: 54, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, background: T.panel2, border: `1px solid ${review && lb === "Revisões" ? T.gold : T.border}`, color: review && lb === "Revisões" ? T.gold : T.accentSoft, fontFamily: F.ui, fontWeight: 700, fontSize: 12, letterSpacing: "0.06em", cursor: "pointer", minWidth: 0 }}>
            <span aria-hidden="true" style={{ fontSize: 17 }}>{ic}</span>{lb.toUpperCase()}
          </button>
        ))}
      </div>

      <button onClick={onDiary} style={{ width: "100%", minHeight: 52, marginTop: 10, background: T.accent, color: T.onAccent || "#04121f", border: "none", fontFamily: F.ui, fontWeight: 700, fontSize: 18, letterSpacing: "0.2em", cursor: "pointer", boxShadow: `0 0 22px ${T.accent}55` }}>
        ✍ DIÁRIO DE HOJE{ds.writtenToday ? " ✓" : ""}
      </button>
    </div>
  );
}

