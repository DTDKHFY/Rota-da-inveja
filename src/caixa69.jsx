/* ==================== CAIXA v69: uma tela só, cada bloco abre o seu detalhe ====================
   Um modelo só. O cartão é dinheiro já gasto: a fatura sai do Livre no dia da compra.
   Configuração em finance.cmd.cx2 (saldo informado, dia do salário, colchão, plano, ações). */
const CX2_ACOES = [
  { id: 1, t: "Vender a CG 150 até 10/12 — cobre a fatura" },
  { id: 2, t: "Reduzir o limite do Nubank no app" },
  { id: 3, t: "Pôr categoria nos gastos de novembro (quase tudo está em Outros)" },
];
const CX2_DEF = { saldo: null, saldoDate: null, payDay: null, colchao: 300, peak: 0, plano: { nome: "Venda da CG 150", valor: 8600, ate: "2026-12-10", feito: false } };
function cx2Of(fin) {
  const c = (fin.cmd && fin.cmd.cx2) || {};
  return { ...CX2_DEF, ...c, plano: { ...CX2_DEF.plano, ...(c.plano || {}) }, acoes: Array.isArray(c.acoes) ? c.acoes : CX2_ACOES };
}
const cx2Pix = (e) => /pix no cr[ée]dito/i.test(e.note || "");
const cx2Inst = (e) => { const m = /^(\d+)\/(\d+)$/.exec(e.inst || ""); return m ? { k: Number(m[1]), n: Number(m[2]) } : null; };
/* compra nova: gasto de verdade naquele dia (sem parcela antiga, antecipação ou ajuste de centavos) */
const cx2New = (e) => { const p = cx2Inst(e); return isSpend(e) && !e.antecipada && !(p && p.k > 1) && !/^ajuste de centavos/i.test(e.note || ""); };
/* juros e IOF embutidos no Pix no crédito, pela simulação do Nubank (R$ 100: 1x 108,40 · 2x 116,72 · 5x 126,30) */
const cx2PixCost = (e) => { const p = cx2Inst(e); const n = p ? p.n : 1; const m = { 1: 0.084, 2: 0.1672, 3: 0.1991, 4: 0.231, 5: 0.263 }[n] || 0.263 + (n - 5) * 0.0319; return e.amount * (m / (1 + m)); };
const cx2Days = (a, b) => Math.round((parseKey(b) - parseKey(a)) / 86400000);
const cx2Short = (k) => `${k.slice(8)}/${k.slice(5, 7)}`;
const cx2Brl0 = (n) => `${n < 0 ? "−" : ""}R$ ${Math.abs(Math.round(n)).toLocaleString("pt-BR")}`;
function cx2NextPay(today, payDay) {
  if (!(payDay >= 1)) return null;
  const mk = today.slice(0, 7);
  const here = `${mk}-${String(Math.min(payDay, daysIn(mk))).padStart(2, "0")}`;
  if (here > today) return here;
  const nk = addMonthsKey(mk, 1);
  return `${nk}-${String(Math.min(payDay, daysIn(nk))).padStart(2, "0")}`;
}

function cx2Model(fin, today) {
  const c = cx2Of(fin);
  const card = (fin.cards || [])[0] || null;
  const week = addDays(today, -6);
  const novas7 = fin.entries.filter((e) => cx2New(e) && e.date >= week && e.date <= today);
  const ritmo = round2(novas7.reduce((a, e) => a + e.amount, 0) / 7);
  const ritmoCard = round2(novas7.filter((e) => e.cardId).reduce((a, e) => a + e.amount, 0) / 7);

  /* cartão */
  let fat = null, used = 0;
  (fin.cards || []).forEach((cd) => { used = round2(used + cardSummary(fin, cd, today).used); });
  if (card) {
    const sm = cardSummary(fin, card, today);
    const unpaid = sm.invoices.filter((i) => !i.paid && i.total > 0);
    const due = unpaid.find((i) => i.closed) || null;
    const open = sm.invoices.find((i) => i.key === sm.current) || { key: sm.current, total: 0, due: invoiceDueDate(card, sm.current), closed: false };
    const show = due || open;
    const closeDate = invoiceCloseDate(card, open.key);
    const toClose = Math.max(0, cx2Days(today, closeDate));
    const proj = round2(open.total + ritmoCard * toClose);
    const list = fin.entries.filter((e) => e.cardId === card.id && !e.cardPayment && e.invoice === show.key);
    const pix = list.filter(cx2Pix);
    const sumL = (l) => round2(l.reduce((a, e) => a + e.amount, 0));
    const antecip = list.filter((e) => e.antecipada);
    const antigas = list.filter((e) => { const p = cx2Inst(e); return p && p.k > 1 && !e.antecipada; });
    fat = {
      card, show, isDue: !!due, open, closeDate, toClose, proj, limit: card.limit || 0, used: sm.used,
      pixN: pix.length, pix: sumL(pix), pixCost: round2(pix.reduce((a, e) => a + cx2PixCost(e), 0)),
      antecip: sumL(antecip), antigas: sumL(antigas), novas: round2(sumL(list) - sumL(antecip) - sumL(antigas)),
      next: unpaid.filter((i) => i.key > show.key).map((i) => ({ key: i.key, total: i.total })),
    };
  }
  const debts = round2((fin.debts || []).reduce((a, d) => a + (d.balance || 0), 0));
  const dt = round2(used + debts);
  const peak = Math.max(c.peak || 0, dt);

  /* plano que cobre a dívida (venda da moto) */
  const plano = c.plano && c.plano.valor > 0 && !c.plano.feito ? c.plano : null;
  const planoVivo = plano && (!plano.ate || plano.ate >= today);

  /* Livre hoje */
  const nextPay = cx2NextPay(today, Number(c.payDay));
  let livre = null, parts = null;
  if (c.saldo != null && nextPay) {
    const since = c.saldoDate || today;
    const mov = fin.entries.filter((e) => e.accountId && e.date > since && e.type !== "transfer").reduce((a, e) => a + (e.type === "in" ? e.amount : -e.amount), 0);
    const S = round2(Number(c.saldo) + mov);
    const D = Math.max(1, cx2Days(today, nextPay));
    const mk = today.slice(0, 7);
    const recs = [...recurringStatus(fin, mk, today).filter((r) => !r.done && r.due >= Number(today.slice(8))).map((r) => ({ ...r, date: `${mk}-${String(r.due).padStart(2, "0")}` })),
      ...(nextPay.slice(0, 7) !== mk ? recurringStatus(fin, nextPay.slice(0, 7), today).filter((r) => !r.done).map((r) => ({ ...r, date: `${nextPay.slice(0, 7)}-${String(r.due).padStart(2, "0")}` })) : [])]
      .filter((r) => r.date < nextPay && !r.cardId);
    const C = round2(recs.reduce((a, r) => a + (r.amount || 0), 0));
    const cardOwed = fat ? round2((fat.isDue ? fat.show.total : 0) + fat.open.total) : 0;
    const P = planoVivo ? Math.min(cardOwed, plano.valor) : 0;
    const T2 = round2(cardOwed - P);
    const B = Number(c.colchao) || 0;
    livre = Math.floor((S - C - T2 - B) / D / 5) * 5;
    if (S - C - T2 - B < 0) livre = Math.floor((S - C - T2 - B) / D);
    parts = { S, C, T: T2, P, B, D, nextPay };
  }

  /* mês */
  const mk = today.slice(0, 7);
  const novasMes = fin.entries.filter((e) => cx2New(e) && e.date.slice(0, 7) === mk);
  const byCat = {};
  novasMes.forEach((e) => { byCat[e.cat] = round2((byCat[e.cat] || 0) + e.amount); });
  const acao = c.acoes.find((a) => !a.done) || null;
  return {
    c, ritmo, ritmoCard, fat, dt, debts, peak, plano, planoVivo, livre, parts,
    mes: { total: round2(novasMes.reduce((a, e) => a + e.amount, 0)), pixN: novasMes.filter(cx2Pix).length, n: novasMes.length, byCat: Object.entries(byCat).sort((a, b) => b[1] - a[1]) },
    acao,
  };
}

/* ----- peças ----- */
function Cx2Bar({ parts, h = 7 }) {
  return (
    <div style={{ height: h, background: T.track, position: "relative", overflow: "hidden", marginTop: 8 }}>
      {parts.map((p, i) => <div key={i} style={{ position: "absolute", top: 0, bottom: 0, left: `${Math.max(0, Math.min(100, p.from))}%`, width: `${Math.max(0, Math.min(100, p.to) - Math.max(0, p.from))}%`, background: p.color }} />)}
    </div>
  );
}
function Cx2Tile({ label, value, valueColor, sub, bar, go = "ABRIR ›", onClick, wide }) {
  return (
    <button onClick={onClick} data-pn=""
      style={{ gridColumn: wide ? "1 / -1" : undefined, minHeight: 132, display: "flex", flexDirection: "column", alignItems: "stretch", textAlign: "left", padding: "12px 12px 10px", background: T.panel, border: `1px solid ${T.border}`, color: T.text, fontFamily: F.ui, cursor: "pointer", minWidth: 0 }}>
      <span style={cxLbl}>{label}</span>
      <span style={{ ...cxMono, fontFamily: F.display, fontSize: 27, fontWeight: 700, lineHeight: 1.05, marginTop: 6, color: valueColor || T.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{value}</span>
      <span style={{ fontSize: 13, color: T.muted, marginTop: 4, lineHeight: 1.25 }}>{sub}</span>
      {bar}
      <span style={{ marginTop: "auto", paddingTop: 8, fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", color: T.accentSoft }}>{go}</span>
    </button>
  );
}
function Cx2Row({ k, v, vColor, sub }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10, padding: "9px 0", borderTop: `1px solid ${T.border}66`, fontSize: 15 }}>
      <span style={{ color: T.muted, minWidth: 0 }}>{k}{sub && <span style={{ display: "block", fontSize: 12.5 }}>{sub}</span>}</span>
      <b style={{ ...cxMono, color: vColor || T.text, whiteSpace: "nowrap", fontWeight: 700 }}>{v}</b>
    </div>
  );
}
const cx2Big = (color) => ({ ...cxMono, fontFamily: F.display, fontSize: 40, fontWeight: 700, lineHeight: 1, color: color || T.text });

/* ----- tela principal ----- */
function CaixaV2({ finance, fin, today, onLancar }) {
  const m = cx2Model(finance, today);
  const [open, setOpenRaw] = useState(null);
  const [tab, setTab] = useState("extrato");
  const saveC = (patch) => { const cur = (finance.cmd && finance.cmd.cx2) || {}; fin.setCmd({ cx2: { ...cur, ...patch } }); };
  /* o pico da dívida fica guardado para medir quanto já foi derrotado */
  useEffect(() => { if (m.dt > (m.c.peak || 0)) saveC({ peak: m.dt }); }, [m.dt]);
  /* o Voltar do celular fecha o detalhe */
  useEffect(() => {
    if (!open) return undefined;
    let popped = false;
    try { window.history.pushState({ rbCx2: 1 }, ""); } catch (e) { /* sem histórico */ }
    const onPop = () => { popped = true; setOpenRaw(null); };
    window.addEventListener("popstate", onPop);
    try { window.scrollTo(0, 0); } catch (e) { /* ignora */ }
    return () => { window.removeEventListener("popstate", onPop); if (!popped) { try { if (window.history.state && window.history.state.rbCx2) window.history.back(); } catch (e) { /* ignora */ } } };
  }, [open]);
  const go = (k, t) => { if (t) setTab(t); setOpenRaw(k); };
  const back = () => setOpenRaw(null);

  if (open) {
    const titles = { livre: "Livre hoje", fatura: m.fat && m.fat.isDue ? "Fatura a pagar" : "Fatura", inimigo: "Inimigo", det: "Detalhes" };
    return (
      <div className="cx-rise">
        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "2px 0 12px" }}>
          <button onClick={back} style={{ minHeight: 42, padding: "0 14px", background: "none", border: `1px solid ${T.border}`, color: T.accentSoft, fontFamily: F.ui, fontWeight: 700, fontSize: 14, letterSpacing: "0.08em", cursor: "pointer" }}>‹ VOLTAR</button>
          <span style={{ ...cxLbl, flex: 1, textAlign: "right" }}>{titles[open]}</span>
        </div>
        {open === "livre" && <Cx2Livre m={m} finance={finance} today={today} go={go} />}
        {open === "fatura" && <Cx2Fatura m={m} fin={fin} today={today} />}
        {open === "inimigo" && <Cx2Inimigo m={m} go={go} />}
        {open === "det" && <Cx2Detalhes m={m} finance={finance} fin={fin} today={today} tab={tab} setTab={setTab} saveC={saveC} />}
      </div>
    );
  }

  const f = m.fat;
  const livreOk = m.livre != null;
  const ritmoPct = livreOk && m.ritmo > 0 ? Math.max(4, Math.min(100, (Math.max(0, m.livre) / m.ritmo) * 100)) : 100;
  const dPct = m.peak > 0 ? Math.round(((m.peak - m.dt) / m.peak) * 100) : 0;
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <Cx2Tile label="Livre hoje" onClick={() => (livreOk ? go("livre") : go("det", "ajustes"))}
          value={livreOk ? <>{cx2Brl0(m.livre)}<span style={{ fontSize: 15 }}>/dia</span></> : "—"} valueColor={livreOk ? (m.livre < 0 ? T.danger : T.accent) : T.muted}
          sub={livreOk ? <>ritmo: <b style={{ color: m.ritmo > Math.max(0, m.livre) ? T.danger : T.good }}>{cx2Brl0(m.ritmo)}/dia</b></> : "informe o saldo e o dia do salário"}
          bar={livreOk ? <Cx2Bar parts={[{ from: 0, to: ritmoPct, color: T.accent }, { from: ritmoPct, to: 100, color: m.ritmo > Math.max(0, m.livre) ? T.danger : T.track }]} /> : null}
          go={livreOk ? "ABRIR ›" : "CONFIGURAR ›"} />
        {f ? (
          <Cx2Tile label={f.isDue ? `A pagar · vence ${cx2Short(f.show.due)}` : `Fatura ${monthShort(f.show.key)}`} onClick={() => go("fatura")}
            value={cx2Brl0(f.show.total)} valueColor={f.isDue ? (f.show.overdue ? T.danger : T.gold) : T.text}
            sub={f.isDue ? (f.show.overdue ? "ATRASADA" : `próxima: ${cx2Brl0(f.open.total)}`) : <>fecha {cx2Short(f.closeDate)} · vai a <b style={{ color: f.proj > f.limit * 0.9 ? T.danger : T.text }}>{cx2Brl0(f.proj)}</b></>}
            bar={<Cx2Bar parts={[{ from: 0, to: f.limit ? (f.show.total / f.limit) * 100 : 0, color: T.gold }, ...(!f.isDue && f.limit ? [{ from: (f.show.total / f.limit) * 100, to: (f.proj / f.limit) * 100, color: `${T.danger}aa` }] : [])]} />} />
        ) : (
          <Cx2Tile label="Cartão" value="—" valueColor={T.muted} sub="nenhum cartão cadastrado" go="CADASTRAR ›" onClick={() => go("det", "contas")} />
        )}
        <Cx2Tile label="Inimigo" onClick={() => go("inimigo")} value={cx2Brl0(m.dt)} valueColor={m.dt > 0 ? T.danger : T.good}
          sub={m.dt > 0 ? <>dívida total<br />{dPct}% derrotado</> : "nenhuma dívida"} bar={m.dt > 0 ? <Cx2Bar parts={[{ from: 0, to: 100 - dPct, color: T.danger }]} /> : null} />
        <Cx2Tile label={`Mês · ${monthShort(today.slice(0, 7))}`} onClick={() => go("det", "extrato")} value={cx2Brl0(m.mes.total)}
          sub={<>compras novas<br />{m.mes.pixN > 0 ? <b style={{ color: T.gold }}>{m.mes.pixN} Pix no crédito</b> : "nenhum Pix no crédito"}</>} />
      </div>

      <div data-pn="" style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8, padding: "10px 12px", background: T.panel, border: `1px solid ${T.gold}88` }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={cxLbl}>Próxima ação</div>
          <div style={{ fontSize: 15.5, lineHeight: 1.25, marginTop: 2, color: m.acao ? T.gold : T.muted, fontWeight: 600 }}>{m.acao ? m.acao.t : "Nada pendente. Adicione em Ajustes."}</div>
        </div>
        {m.acao && <button onClick={() => saveC({ acoes: m.c.acoes.map((a) => (a.id === m.acao.id ? { ...a, done: true, doneAt: today } : a)) })}
          style={{ minHeight: 44, padding: "0 14px", background: "rgba(255,201,92,0.08)", border: `1px solid ${T.gold}`, color: T.gold, fontFamily: F.ui, fontWeight: 700, fontSize: 14, letterSpacing: "0.1em", cursor: "pointer" }}>FEITO</button>}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6, marginTop: 8 }}>
        {[["extrato", "≡", "Extrato"], ["categorias", "◔", "Categorias"], ["contas", "▣", "Contas"], ["ajustes", "⚙", "Ajustes"]].map(([k, ic, lb]) => (
          <button key={k} onClick={() => go("det", k)} style={{ minHeight: 54, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, background: T.panel2, border: `1px solid ${T.border}`, color: T.accentSoft, fontFamily: F.ui, fontWeight: 700, fontSize: 12, letterSpacing: "0.06em", cursor: "pointer" }}>
            <span aria-hidden="true" style={{ fontSize: 17 }}>{ic}</span>{lb.toUpperCase()}
          </button>
        ))}
      </div>

      <button onClick={onLancar} style={{ width: "100%", minHeight: 52, marginTop: 10, background: T.accent, color: T.onAccent || "#04121f", border: "none", fontFamily: F.ui, fontWeight: 700, fontSize: 18, letterSpacing: "0.2em", cursor: "pointer", boxShadow: `0 0 22px ${T.accent}55` }}>+ LANÇAR</button>
    </div>
  );
}

/* ----- detalhes ----- */
function Cx2Livre({ m, finance, today, go }) {
  const p = m.parts;
  const days = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
  const vals = days.map((d) => round2(finance.entries.filter((e) => cx2New(e) && e.date === d).reduce((a, e) => a + e.amount, 0)));
  const max = Math.max(1, ...vals, Math.max(0, m.livre));
  return (
    <>
      <div data-pn="" style={{ padding: "16px 14px", background: T.panel, border: `1px solid ${T.border}`, textAlign: "center" }}>
        <div style={cxLbl}>Pode gastar hoje</div>
        <div style={{ ...cx2Big(m.livre < 0 ? T.danger : T.accent), fontSize: 54, marginTop: 6 }}>{cx2Brl0(m.livre)}<span style={{ fontSize: 20 }}>/dia</span></div>
        <div style={{ fontSize: 14, color: T.muted, marginTop: 6 }}>até o salário de {cx2Short(p.nextPay)} · {p.D} dia{p.D > 1 ? "s" : ""}</div>
        {m.livre < 0 && <div style={{ fontSize: 14, color: T.danger, marginTop: 6 }}>Negativo: você está gastando o próximo salário.</div>}
      </div>
      <div style={{ marginTop: 6 }}>
        <Cx2Row k="Saldo da conta" sub={m.c.saldoDate ? `informado em ${cx2Short(m.c.saldoDate)} + o que entrou e saiu depois` : null} v={brl(p.S)} />
        <Cx2Row k="− contas fixas até o salário" v={brl(p.C)} />
        <Cx2Row k="− cartão (fatura aberta e a pagar)" sub={p.P > 0 ? `já descontado ${brl(p.P)} do plano: ${m.plano.nome}` : null} v={brl(p.T)} />
        <Cx2Row k="− colchão" v={brl(p.B)} />
        <Cx2Row k="÷ dias até o salário" v={String(p.D)} />
      </div>
      <div style={{ ...cxLbl, marginTop: 16 }}>Seu gasto por dia · últimos 7 · média {cx2Brl0(m.ritmo)}</div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 96, marginTop: 10, position: "relative" }}>
        {m.livre > 0 && <div style={{ position: "absolute", left: 0, right: 0, bottom: `${(m.livre / max) * 100}%`, borderTop: `1px dashed ${T.accent}`, pointerEvents: "none" }} />}
        {vals.map((v, i) => (
          <div key={i} style={{ flex: 1, height: `${Math.max(2, (v / max) * 100)}%`, background: v > Math.max(0, m.livre) ? T.danger : T.accent, opacity: 0.88 }} title={brl(v)} />
        ))}
      </div>
      <div style={{ display: "flex", gap: 5, marginTop: 4 }}>{days.map((d) => <span key={d} style={{ flex: 1, textAlign: "center", fontSize: 11, color: T.muted }}>{d.slice(8)}</span>)}</div>
      <button onClick={() => go("det", "ajustes")} style={{ marginTop: 14, width: "100%", minHeight: 44, background: "none", border: `1px solid ${T.border}`, color: T.accentSoft, fontFamily: F.ui, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Atualizar saldo e salário</button>
    </>
  );
}

function Cx2Fatura({ m, fin, today }) {
  const f = m.fat;
  const [armed, setArmed] = useState(false);
  if (!f) return null;
  const s = f.show;
  return (
    <>
      <div style={cx2Big(s.overdue ? T.danger : T.text)}>{brl(s.total)}</div>
      <div style={{ fontSize: 14.5, color: T.muted, marginTop: 6 }}>
        {f.isDue ? <>fatura de {monthShort(s.key)} · {s.overdue ? <b style={{ color: T.danger }}>venceu {cx2Short(s.due)}</b> : <>vence {cx2Short(s.due)}</>}</> : <>fecha {cx2Short(f.closeDate)} · vence {cx2Short(s.due)}</>} · limite {brl(f.limit)}
      </div>
      {!f.isDue && (
        <>
          <Cx2Bar h={9} parts={[{ from: 0, to: f.limit ? (s.total / f.limit) * 100 : 0, color: T.gold }, { from: f.limit ? (s.total / f.limit) * 100 : 0, to: f.limit ? (f.proj / f.limit) * 100 : 0, color: `${T.danger}aa` }]} />
          <div style={{ fontSize: 14, marginTop: 6 }}>No seu ritmo ({cx2Brl0(m.ritmoCard)}/dia no cartão) fecha em <b style={{ color: f.proj > f.limit * 0.9 ? T.danger : T.text }}>≈ {brl(f.proj)}</b>{f.proj > f.limit ? " — passa do limite" : ""}</div>
        </>
      )}
      <div style={{ marginTop: 8 }}>
        {f.pixN > 0 && <Cx2Row k={`Pix no crédito (${f.pixN})`} sub={`≈ ${brl(f.pixCost)} disso é juros e IOF`} v={brl(f.pix)} vColor={T.gold} />}
        <Cx2Row k="Compras do ciclo" v={brl(f.novas)} />
        {f.antecip > 0 && <Cx2Row k="Parcelas antecipadas" v={brl(f.antecip)} />}
        {f.antigas > 0 && <Cx2Row k="Parcelas de compras antigas" v={brl(f.antigas)} />}
        {f.isDue && <Cx2Row k={`Fatura aberta (${monthShort(f.open.key)})`} v={brl(f.open.total)} />}
      </div>
      {f.next.length > 0 && (
        <>
          <div style={{ ...cxLbl, marginTop: 14 }}>Já comprometido nas próximas</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6 }}>
            {f.next.map((n) => <span key={n.key} style={{ padding: "6px 9px", border: `1px solid ${T.border}`, fontSize: 13.5 }}>{monthShort(n.key)} <b style={cxMono}>{cx2Brl0(n.total)}</b></span>)}
          </div>
        </>
      )}
      {armed ? (
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          <button onClick={() => { fin.payInvoice(f.card.id, s.key, s.total, today); setArmed(false); }} style={{ flex: 1, minHeight: 48, background: T.good, color: "#04121f", border: "none", fontFamily: F.ui, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Confirmar: paguei {brl(s.total)}</button>
          <button onClick={() => setArmed(false)} style={{ minHeight: 48, padding: "0 14px", background: "none", border: `1px solid ${T.border}`, color: T.muted, fontFamily: F.ui, fontSize: 14, cursor: "pointer" }}>Cancelar</button>
        </div>
      ) : (
        <button onClick={() => setArmed(true)} style={{ width: "100%", minHeight: 48, marginTop: 14, background: "rgba(94,234,212,0.08)", border: `1px solid ${T.good}`, color: T.good, fontFamily: F.ui, fontWeight: 700, fontSize: 15, letterSpacing: "0.12em", cursor: "pointer" }}>PAGUEI ESTA FATURA</button>
      )}
    </>
  );
}

function Cx2Inimigo({ m, go }) {
  const dPct = m.peak > 0 ? Math.round(((m.peak - m.dt) / m.peak) * 100) : 0;
  const f = m.fat;
  return (
    <>
      <div style={cx2Big(m.dt > 0 ? T.danger : T.good)}>{brl(m.dt)}</div>
      <div style={{ fontSize: 14.5, color: T.muted, marginTop: 6 }}>{m.dt > 0 ? `tudo o que você deve · ${dPct}% derrotado (pico ${brl(m.peak)})` : "nenhuma dívida aberta"}</div>
      {m.dt > 0 && <Cx2Bar h={12} parts={[{ from: 0, to: m.peak ? (m.dt / m.peak) * 100 : 100, color: T.danger }, { from: m.peak ? (m.dt / m.peak) * 100 : 100, to: 100, color: T.good }]} />}
      <div style={{ marginTop: 8 }}>
        {f && f.isDue && <Cx2Row k={`Fatura a pagar (${monthShort(f.show.key)})`} v={brl(f.show.total)} />}
        {f && <Cx2Row k={`Fatura aberta (${monthShort(f.open.key)})`} v={brl(f.open.total)} />}
        {f && f.next.length > 0 && <Cx2Row k={`Parcelas até ${monthShort(f.next[f.next.length - 1].key)}`} v={brl(f.next.reduce((a, n) => a + n.total, 0))} />}
        {m.debts > 0 && <Cx2Row k="Outras dívidas" v={brl(m.debts)} />}
        {m.plano && <Cx2Row k={`${m.plano.nome} (plano${m.plano.ate ? ` até ${cx2Short(m.plano.ate)}` : ""})`} v={`− ${brl(m.plano.valor)}`} vColor={m.planoVivo ? T.good : T.danger} sub={m.planoVivo ? null : "prazo passou sem o dinheiro entrar"} />}
        {m.plano && <Cx2Row k={m.plano.valor >= m.dt ? "Sobra depois do plano" : "Falta depois do plano"} v={brl(Math.abs(m.plano.valor - m.dt))} vColor={m.plano.valor >= m.dt ? T.good : T.danger} />}
      </div>
      <div data-pn="" style={{ marginTop: 14, padding: "12px", background: T.panel, border: `1px solid ${T.border}`, fontSize: 15, lineHeight: 1.4 }}>
        <div style={{ ...cxLbl, marginBottom: 4 }}>Regras</div>
        Nunca rotativo · zero Pix no crédito · nenhuma parcela nova até zerar
      </div>
      <button onClick={() => go("det", "ajustes")} style={{ marginTop: 10, width: "100%", minHeight: 44, background: "none", border: `1px solid ${T.border}`, color: T.accentSoft, fontFamily: F.ui, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Editar o plano</button>
    </>
  );
}

function Cx2Detalhes({ m, finance, fin, today, tab, setTab, saveC }) {
  const tabs = [["extrato", "Extrato"], ["categorias", "Categorias"], ["contas", "Contas"], ["ajustes", "Ajustes"]];
  return (
    <>
      <div role="tablist" style={{ display: "flex", border: `1px solid ${T.border}`, marginBottom: 12 }}>
        {tabs.map(([k, lb]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
            style={{ flex: 1, minHeight: 42, background: tab === k ? `${T.accent}22` : "none", border: "none", color: tab === k ? T.accent : T.muted, fontFamily: F.ui, fontWeight: 700, fontSize: 12.5, letterSpacing: "0.08em", cursor: "pointer" }}>{lb.toUpperCase()}</button>
        ))}
      </div>
      {tab === "extrato" && <Cx2Extrato finance={finance} fin={fin} today={today} />}
      {tab === "categorias" && (
        <>
          <div style={cxLbl}>Compras novas de {monthShort(today.slice(0, 7))} por categoria · {brl(m.mes.total)}</div>
          <div style={{ marginTop: 8 }}>
            {m.mes.byCat.length === 0 && <div style={{ color: T.muted, fontSize: 14 }}>Nenhuma compra neste mês.</div>}
            {m.mes.byCat.map(([cat, v]) => {
              const pct = m.mes.total ? (v / m.mes.total) * 100 : 0;
              return (
                <div key={cat} style={{ marginBottom: 9 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14.5 }}><span>{CAT_ICON[cat] || "•"} {cat}{cat === "Outros" && pct > 40 ? <span style={{ color: T.gold }}> · sem categoria</span> : null}</span><b style={cxMono}>{brl(v)} · {Math.round(pct)}%</b></div>
                  <Cx2Bar h={6} parts={[{ from: 0, to: pct, color: cat === "Outros" ? T.gold : T.accent }]} />
                </div>
              );
            })}
          </div>
          <CategoryManager finance={finance} fin={fin} />
        </>
      )}
      {tab === "contas" && (
        <>
          <AccountsPanel finance={finance} today={today} fin={fin} />
          <CardsPanel finance={finance} today={today} fin={fin} />
          <RecurringPanel finance={finance} viewMonth={today.slice(0, 7)} today={today} fin={fin} />
        </>
      )}
      {tab === "ajustes" && <Cx2Ajustes m={m} today={today} saveC={saveC} />}
    </>
  );
}

function Cx2Extrato({ finance, fin, today }) {
  const [month, setMonth] = useState(today.slice(0, 7));
  const [openDay, setOpenDay] = useState(null);
  const [edit, setEdit] = useState(false);
  const list = finance.entries.filter((e) => e.date && e.date.slice(0, 7) === month && e.type !== "transfer").sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : (b.id || 0) - (a.id || 0)));
  const days = [];
  list.forEach((e) => { const d = days[days.length - 1]; if (d && d.date === e.date) d.items.push(e); else days.push({ date: e.date, items: [e] }); });
  const wd = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];
  const clean = (n) => (n || "").replace(/^Pix no Cr[ée]dito - /i, "").replace(/\s+-\s+\d+\/\d+$/, "");
  const row = (e) => {
    const p = cx2Inst(e);
    const tag = e.cardPayment ? "pagamento de fatura" : e.antecipada ? "antecipada" : p && p.k > 1 ? `parcela ${e.inst}` : p ? `${p.n}x` : e.cardId ? "cartão" : e.type === "in" ? "entrada" : "conta";
    return (
      <div key={e.id} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "8px 0", borderTop: `1px solid ${T.border}55`, fontSize: 14.5 }}>
        <span style={{ minWidth: 0 }}><span style={{ display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{clean(e.note) || e.cat}</span><span style={{ fontSize: 12, color: T.muted }}>{e.cat} · {tag}</span></span>
        <b style={{ ...cxMono, whiteSpace: "nowrap", color: e.type === "in" ? T.good : T.text }}>{e.type === "in" ? "+" : ""}{brl(e.amount)}</b>
      </div>
    );
  };
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
        <button onClick={() => setMonth(addMonthsKey(month, -1))} aria-label="Mês anterior" style={{ minWidth: 44, minHeight: 40, background: "none", border: `1px solid ${T.border}`, color: T.accentSoft, cursor: "pointer", fontSize: 18 }}>‹</button>
        <span style={{ flex: 1, textAlign: "center", fontWeight: 700, letterSpacing: "0.12em" }}>{monthLabel(month).toUpperCase()}</span>
        <button onClick={() => setMonth(addMonthsKey(month, 1))} aria-label="Próximo mês" style={{ minWidth: 44, minHeight: 40, background: "none", border: `1px solid ${T.border}`, color: T.accentSoft, cursor: "pointer", fontSize: 18 }}>›</button>
      </div>
      {days.length === 0 && <div style={{ color: T.muted, fontSize: 14, padding: "12px 0" }}>Nada lançado neste mês.</div>}
      {days.map((d) => {
        const pix = d.items.filter(cx2Pix);
        const other = d.items.filter((e) => !cx2Pix(e));
        const tot = round2(d.items.filter((e) => isSpend(e)).reduce((a, e) => a + e.amount, 0));
        const grouped = pix.length >= 3 && openDay !== d.date;
        return (
          <div key={d.date} style={{ marginTop: 10 }}>
            <div style={{ ...cxLbl, display: "flex", justifyContent: "space-between" }}><span>{cx2Short(d.date)} · {wd[parseKey(d.date).getDay()]}</span>{tot > 0 && <span>{brl(tot)}</span>}</div>
            {grouped ? (
              <button onClick={() => setOpenDay(d.date)} style={{ width: "100%", display: "flex", justifyContent: "space-between", padding: "8px 0", background: "none", border: "none", borderTop: `1px solid ${T.border}55`, color: T.text, fontFamily: F.ui, fontSize: 14.5, cursor: "pointer", textAlign: "left" }}>
                <span><span style={{ color: T.gold }}>Pix no crédito</span> · {pix.length} lançamentos ›</span><b style={cxMono}>{brl(round2(pix.reduce((a, e) => a + e.amount, 0)))}</b>
              </button>
            ) : pix.map(row)}
            {other.map(row)}
          </div>
        );
      })}
      <button onClick={() => setEdit(!edit)} style={{ marginTop: 14, width: "100%", minHeight: 44, background: "none", border: `1px solid ${T.border}`, color: T.accentSoft, fontFamily: F.ui, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>{edit ? "Fechar edição" : "Editar ou apagar lançamentos"}</button>
      {edit && <EntryList finance={finance} period={{ unit: "mes", anchor: `${month}-01` }} fin={fin} />}
    </>
  );
}

function Cx2Ajustes({ m, today, saveC }) {
  const c = m.c;
  const [v, setV] = useState({ saldo: c.saldo != null ? String(c.saldo).replace(".", ",") : "", payDay: c.payDay ? String(c.payDay) : "", colchao: String(c.colchao ?? 300), pNome: c.plano.nome || "", pValor: c.plano.valor ? String(c.plano.valor) : "", pAte: c.plano.ate || "", pFeito: !!c.plano.feito });
  const [nova, setNova] = useState("");
  const [msg, setMsg] = useState("");
  const lbl = { display: "block", fontSize: 13, color: T.muted, marginTop: 10 };
  const inp = { ...inputStyle, width: "100%", marginTop: 4 };
  const save = () => {
    const saldo = v.saldo.trim() === "" ? null : parseMoney(v.saldo);
    const payDay = Math.round(Number(v.payDay));
    const colchao = parseMoney(v.colchao);
    if (saldo != null && !isFinite(saldo)) { setMsg("Saldo inválido."); return; }
    if (v.payDay && !(payDay >= 1 && payDay <= 31)) { setMsg("Dia do salário: de 1 a 31."); return; }
    const saldoChanged = saldo !== c.saldo;
    saveC({ saldo, saldoDate: saldo == null ? null : saldoChanged ? today : c.saldoDate || today, payDay: v.payDay ? payDay : null, colchao: isFinite(colchao) ? colchao : 0,
      plano: { nome: v.pNome.trim() || "Plano", valor: parseMoney(v.pValor) || 0, ate: v.pAte || null, feito: v.pFeito } });
    setMsg("Salvo.");
  };
  const acoes = c.acoes;
  return (
    <>
      <div style={cxLbl}>Para o Livre hoje</div>
      <label style={lbl}>Saldo da conta hoje (R$){c.saldoDate ? ` · último: ${cx2Short(c.saldoDate)}` : ""}
        <input value={v.saldo} onChange={(e) => setV({ ...v, saldo: e.target.value })} inputMode="decimal" placeholder="ex.: 600,00" style={inp} />
      </label>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <label style={lbl}>Dia do salário
          <input value={v.payDay} onChange={(e) => setV({ ...v, payDay: e.target.value })} inputMode="numeric" placeholder="ex.: 5" style={inp} />
        </label>
        <label style={lbl}>Colchão (R$)
          <input value={v.colchao} onChange={(e) => setV({ ...v, colchao: e.target.value })} inputMode="decimal" style={inp} />
        </label>
      </div>
      <div style={{ ...cxLbl, marginTop: 18 }}>Plano contra a dívida</div>
      <label style={lbl}>O que vai cobrir
        <input value={v.pNome} onChange={(e) => setV({ ...v, pNome: e.target.value })} style={inp} />
      </label>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <label style={lbl}>Valor (R$)
          <input value={v.pValor} onChange={(e) => setV({ ...v, pValor: e.target.value })} inputMode="decimal" style={inp} />
        </label>
        <label style={lbl}>Até
          <input type="date" value={v.pAte} onChange={(e) => setV({ ...v, pAte: e.target.value })} style={{ ...inp, colorScheme: T.light ? "light" : "dark" }} />
        </label>
      </div>
      <label style={{ ...lbl, display: "flex", alignItems: "center", gap: 8 }}>
        <input type="checkbox" checked={v.pFeito} onChange={(e) => setV({ ...v, pFeito: e.target.checked })} style={{ width: 20, height: 20 }} /> O dinheiro já entrou (lance a entrada na conta)
      </label>
      <button onClick={save} style={{ ...btnPrimary, width: "100%", minHeight: 48, marginTop: 14 }}>Salvar</button>
      {msg && <div role="status" style={{ fontSize: 14, marginTop: 6, color: msg === "Salvo." ? T.good : T.danger }}>{msg}</div>}

      <div style={{ ...cxLbl, marginTop: 20 }}>Próximas ações (uma aparece por vez)</div>
      {acoes.map((a) => (
        <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderTop: `1px solid ${T.border}55`, fontSize: 14.5 }}>
          <span style={{ flex: 1, color: a.done ? T.muted : T.text, textDecoration: a.done ? "line-through" : "none" }}>{a.t}</span>
          {a.done && <button onClick={() => saveC({ acoes: acoes.map((x) => (x.id === a.id ? { ...x, done: false } : x)) })} style={{ minHeight: 36, background: "none", border: `1px solid ${T.border}`, color: T.muted, fontFamily: F.ui, fontSize: 12.5, cursor: "pointer", padding: "0 8px" }}>voltar</button>}
          <button onClick={() => saveC({ acoes: acoes.filter((x) => x.id !== a.id) })} aria-label={`Apagar ${a.t}`} style={{ minWidth: 36, minHeight: 36, background: "none", border: "none", color: T.muted, fontSize: 17, cursor: "pointer" }}>×</button>
        </div>
      ))}
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <input value={nova} onChange={(e) => setNova(e.target.value)} placeholder="nova ação" maxLength={90} style={{ ...inputStyle, flex: 1 }} />
        <button onClick={() => { if (!nova.trim()) return; saveC({ acoes: [...acoes, { id: Date.now(), t: nova.trim() }] }); setNova(""); }} style={{ ...btnPrimary, minHeight: 44 }}>+</button>
      </div>
    </>
  );
}

