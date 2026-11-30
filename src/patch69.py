#!/usr/bin/env python3
"""v69: Caixa novo — uma tela só, blocos que abrem o detalhe; sai o Comando e o Arquivo (dois modelos viram um)."""
import sys, re
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
NEW = open(sys.argv[2], encoding='utf-8').read()

def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:100], s.count(a))
    s = s.replace(a, b)

def cut_between(start, end):
    global s
    i = s.index(start); j = s.index(end, i)
    s = s[:i] + s[j:]

# 1. sai o Centro de Comando (modelo novo de v57) e as telas dele
cut_between('/* ==================== CAIXA · CENTRO DE COMANDO (v57)', '/* ----- peças visuais ----- */')
cut_between('/* ----- 1. COMANDO ----- */', '/* ==================== SINCRONIZAÇÃO COM GITHUB (v60)')

# 2. a aba: uma tela, sheet e aviso fora da camada das abas (o aviso não fica mais embaixo da barra)
i = s.index('function FinanceTab({ finance, fin, trading, trd }) {')
j = s.index('/* ----- topo do Caixa: saldo, despesas/renda, período, rosca ----- */')
s = s[:i] + NEW + r'''function FinanceTab({ finance, fin, trading, trd }) {
  const today = dayKey(new Date());
  const [view, setViewRaw] = useState(() => { try { return localStorage.getItem("rb.cx.view") === "trading" ? "trading" : "caixa"; } catch (e) { return "caixa"; } });
  const setView = (v) => { setViewRaw(v); try { localStorage.setItem("rb.cx.view", v); } catch (e) { /* sem armazenamento */ } };
  const [sheet, setSheet] = useState(false);
  const [toast, setToast] = useState(null);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  /* a janela de lançamento fecha com o Voltar do celular e com Esc */
  useEffect(() => {
    if (!sheet) return;
    let popped = false;
    try { window.history.pushState({ rbSheet: 1 }, ""); } catch (e) { /* sem histórico */ }
    const onPop = () => { popped = true; setSheet(false); };
    const onKey = (e) => { if (e.key === "Escape") setSheet(false); };
    window.addEventListener("popstate", onPop);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("keydown", onKey);
      if (!popped) { try { if (window.history.state && window.history.state.rbSheet) window.history.back(); } catch (e) { /* ignora */ } }
    };
  }, [sheet]);
  const onSaved = (id, text) => {
    setSheet(false);
    setToast({ id, text });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 7000);
  };

  return (
    <>
      <CxSwitch view={view} setView={setView} />
      {view === "trading" ? <TradingTab trading={trading} trd={trd} today={today} /> : <CaixaV2 finance={finance} fin={fin} today={today} onLancar={() => setSheet(true)} />}
      {sheet && ReactDOM.createPortal(
        <div role="dialog" aria-modal="true" aria-label="Novo lançamento" onClick={() => setSheet(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", zIndex: 90, display: "flex", alignItems: "flex-end", justifyContent: "center", fontFamily: F.ui, color: T.text }}>
          <div onClick={(e) => e.stopPropagation()}
            style={{ width: "100%", maxWidth: 560, maxHeight: "92vh", overflowY: "auto", background: T.bg, borderTop: `2px solid ${T.accent}`, padding: "6px max(16px, env(safe-area-inset-right, 0px)) calc(20px + env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px))" }}>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button onClick={() => setSheet(false)} style={{ background: "none", border: "none", color: T.muted, fontFamily: F.ui, fontSize: 15, padding: "10px 4px", cursor: "pointer" }}>Fechar</button>
            </div>
            <QuickEntry finance={finance} today={today} fin={fin} onSaved={onSaved} />
          </div>
        </div>, document.body)}
      {toast && ReactDOM.createPortal(
        <div role="status" style={{ position: "fixed", left: 16, right: 16, bottom: "calc(74px + env(safe-area-inset-bottom, 0px))", zIndex: 95, display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: T.bg, border: `1px solid ${T.good}`, boxShadow: `0 0 18px ${T.good}33`, fontFamily: F.ui, color: T.text, maxWidth: 528, margin: "0 auto" }}>
          <span style={{ flex: 1, fontSize: 14.5, lineHeight: 1.3 }}>Salvo: {toast.text}</span>
          <button onClick={() => { fin.removeEntry(toast.id); setToast(null); }} style={{ minHeight: 40, background: "none", border: "none", color: T.good, fontFamily: F.ui, fontWeight: 700, fontSize: 14, letterSpacing: "0.1em", cursor: "pointer", padding: "0 6px" }}>DESFAZER</button>
        </div>, document.body)}
    </>
  );
}

''' + s[j:]

# 3. janela de lançamento: cartão já escolhido, foco no valor, aviso fora da janela, sem o modelo antigo
rep('''function QuickEntry({ finance, today, fin }) {''', '''function QuickEntry({ finance, today, fin, onSaved }) {''')
rep('''  const [payWith, setPayWith] = useState(defaultAccountId(finance) || "");''',
    '''  /* os gastos reais dele são no cartão: o cartão já vem escolhido */
  const [payWith, setPayWith] = useState(() => ((finance.cards || [])[0] ? finance.cards[0].id : defaultAccountId(finance) || ""));''')
rep('''  const showToast = (id, text) => {
    setToast({ id, text });''', '''  const showToast = (id, text) => {
    if (onSaved) { onSaved(id, text); return; }
    setToast({ id, text });''')
rep('''<input id="quick-amount" value={amount}''', '''<input id="quick-amount" autoFocus value={amount}''')
rep('''      {type === "out" && !card && (
        <div style={{ display: "flex", gap: 6, marginTop: 10 }} role="group" aria-label="Envelope">
          {[[false, "Variáveis"], [true, "Livre sem culpa"]].map(([v, label]) => (
            <button key={label} onClick={() => setFree(v)} aria-pressed={free === v} style={{ ...chipStyle(free === v), flex: 1 }}>{label}</button>
          ))}
        </div>
      )}
      {type === "out" && parseMoney(amount) > 0 && <CxOppLine finance={finance} today={today} value={parseMoney(amount)} />}''',
    '''      {type === "out" && card && parseMoney(amount) > 0 && (() => {
        const key = invoiceFor(card, date || today);
        const cur = (cardSummary(finance, card, today).invoices.find((i) => i.key === key) || { total: 0 }).total;
        return <div style={{ marginTop: 10, padding: "8px 10px", border: `1px solid ${T.border}`, fontSize: 14 }}>Fatura de {monthShort(key)} vai para <b style={cxMono}>{brl(round2(cur + parseMoney(amount) / inst))}</b>{inst > 1 ? ` · e ${brl(round2(parseMoney(amount) / inst))}/mês até ${monthShort(addMonthsKey(key, inst - 1))}` : ""}</div>;
      })()}''')


# cartão primeiro na lista de "Pagar com"
rep('''          {accounts.map((a) => (
            <button key={a.id} onClick={() => { setPayWith(a.id); setInst(1); }} aria-pressed={!card && accountId === a.id} style={chipStyle(!card && accountId === a.id)}>{(ACCOUNT_KINDS[a.kind] || {}).icon} {a.name}</button>
          ))}
          {type === "out" && cards.map((c) => (
            <button key={c.id} onClick={() => setPayWith(c.id)} aria-pressed={payWith === c.id} style={chipStyle(payWith === c.id)}>💳 {c.name} crédito</button>
          ))}''', '''          {type === "out" && cards.map((c) => (
            <button key={c.id} onClick={() => setPayWith(c.id)} aria-pressed={payWith === c.id} style={chipStyle(payWith === c.id)}>💳 {c.name} crédito</button>
          ))}
          {accounts.map((a) => (
            <button key={a.id} onClick={() => { setPayWith(a.id); setInst(1); }} aria-pressed={!card && accountId === a.id} style={chipStyle(!card && accountId === a.id)}>{(ACCOUNT_KINDS[a.kind] || {}).icon} {a.name}</button>
          ))}''')

# 4. painéis que só o Caixa antigo usava
def drop_fn(name):
    global s
    m = re.search(r'^function ' + name + r'\(', s, re.M)
    if not m: return False
    nxt = re.compile(r'^(function |const |let |class |/\*)', re.M).search(s, m.end())
    s = s[:m.start()] + s[nxt.start():]
    return True
for name in ['CardHero', 'CaixaHome', 'FreeToSpend', 'OwePanel', 'FinanceMetrics', 'LogDays', 'ReservePanel', 'PlanPanel', 'WhereItWent', 'DebtPanel', 'DueStrip']:
    if re.search(r'<' + name + r'\b', s):
        print('ainda usado, fica:', name); continue
    print('sai' if drop_fn(name) else 'não achei', name)

open(p, 'w', encoding='utf-8').write(s)
print('ok', len(s))
