#!/usr/bin/env python3
"""v74 (aplicar sobre a v73):
- Caixa: sai a cena da caverna. Entra o painel de gastos: saldo, Despesas/Renda, Dia/Semana/Mês/Ano,
  rosca por categoria e lista. Fatura, dívida e livre hoje ficam em 3 blocos pequenos.
- App inteiro: ao tocar num botão ele afunda e a ação dispara 130 ms depois (toque duplo conta como um só)."""
import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()

# 1. sai a cena da caverna
i = s.index('/* ===== Caixa: a caverna do Inimigo')
j = s.index('function CaixaV2({ finance, fin, today, onLancar }) {')
PANEL = r'''/* ===== Caixa: painel de gastos (rosca por categoria) ===== */
const CXD_COLORS = ["#d9a441", "#4fb39a", "#c65f4a", "#8d78c9", "#6f9fc4", "#b8879c", "#8fa35a", "#a89e8c"];
function cxdRange(kind, off, today) {
  if (kind === "dia") { const d = addDays(today, off); return { a: d, b: d, t: off === 0 ? "Hoje" : off === -1 ? "Ontem" : cx2Short(d) }; }
  if (kind === "semana") { const a = addDays(weekStartKey(parseKey(today)), off * 7), b = addDays(a, 6); return { a, b, t: `${Number(a.slice(8))} ${monthShort(a.slice(0, 7))} – ${Number(b.slice(8))} ${monthShort(b.slice(0, 7))}` }; }
  if (kind === "mes") { const n = Number(today.slice(0, 4)) * 12 + Number(today.slice(5, 7)) - 1 + off; const mk = `${Math.floor(n / 12)}-${String((n % 12) + 1).padStart(2, "0")}`; return { a: `${mk}-01`, b: `${mk}-31`, t: `${MONTHS_PT[n % 12]} ${mk.slice(0, 4)}` }; }
  const y = Number(today.slice(0, 4)) + off; return { a: `${y}-01-01`, b: `${y}-12-31`, t: String(y) };
}
function CaixaPainel({ m, finance, today, go, onLancar }) {
  const cxdLine = T.border, cxdBg = T.panel;
  const [side, setSide] = useState("out");
  const [kind, setKind] = useState("mes");
  const [off, setOff] = useState(0);
  const r = cxdRange(kind, off, today);
  const list = finance.entries.filter((e) => (side === "out" ? isSpend(e) && !/^ajuste de centavos/i.test(e.note || "") : e.type === "in" && !e.carry) && e.date >= r.a && e.date <= r.b && e.date <= today);
  const by = {};
  list.forEach((e) => { by[e.cat] = round2((by[e.cat] || 0) + e.amount); });
  const all = Object.entries(by).sort((x, y) => y[1] - x[1]);
  const total = round2(all.reduce((x, y) => x + y[1], 0));
  const rows = all.length > 3 ? [...all.slice(0, 2), [`Mais ${all.length - 2} categorias`, round2(all.slice(2).reduce((x, y) => x + y[1], 0)), true]] : all;
  const saldo = totalBalance(finance);
  const C = 2 * Math.PI * 78;
  let acc = 0;
  const f = m.fat, multi = m.fats && m.fats.length > 1;
  const fTot = multi ? round2(m.fats.reduce((a, x) => a + x.show.total, 0)) : f ? f.show.total : 0;
  const late = (m.fats || []).some((x) => x.isDue && x.show.overdue);
  const plain = { background: "none", border: "none", padding: 0, fontFamily: F.ui, color: T.text, cursor: "pointer" };
  const mini = (label, value, color, onClick) => (
    <button key={label} onClick={onClick} style={{ ...plain, flex: 1, minWidth: 0, height: 48, border: `1px solid ${cxdLine}`, background: cxdBg, textAlign: "left", padding: "0 9px" }}>
      <span style={{ display: "block", fontSize: 11.5, color: T.muted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{label}</span>
      <span style={{ display: "block", fontSize: 16, fontWeight: 700, color, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{value}</span>
    </button>
  );
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 46, marginBottom: 6 }}>
        <button onClick={() => go("det", "contas")} aria-label="Saldo nas contas" style={{ ...plain, textAlign: "left" }}>
          <span style={{ display: "block", fontSize: 12, color: T.muted }}>Saldo nas contas</span>
          <span style={{ display: "block", fontSize: 25, lineHeight: 1.05, fontWeight: 700, color: saldo < 0 ? T.danger : T.text, fontVariantNumeric: "tabular-nums" }}>{brl(saldo)}</span>
        </button>
        <div style={{ display: "flex", border: `1px solid ${cxdLine}` }}>
          {[["out", "Despesas"], ["in", "Renda"]].map(([k, lb]) => (
            <button key={k} onClick={() => setSide(k)} aria-pressed={side === k} style={{ ...plain, height: 36, padding: "0 12px", fontSize: 13.5, fontWeight: 700, background: side === k ? T.accent : "transparent", color: side === k ? (T.onAccent || "#04121f") : T.muted }}>{lb}</button>
          ))}
        </div>
      </div>

      <div style={{ position: "relative", background: cxdBg, border: `1px solid ${cxdLine}`, padding: "2px 10px 10px" }}>
        <div style={{ display: "flex" }}>
          {[["dia", "Dia"], ["semana", "Semana"], ["mes", "Mês"], ["ano", "Ano"]].map(([k, lb]) => (
            <button key={k} onClick={() => { setKind(k); setOff(0); }} aria-pressed={kind === k} style={{ ...plain, flex: 1, height: 38, fontSize: 14.5, fontWeight: kind === k ? 700 : 500, color: kind === k ? T.accent : T.muted, borderBottom: `2px solid ${kind === k ? T.accent : "transparent"}` }}>{lb}</button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 38 }}>
          <button onClick={() => setOff(off - 1)} aria-label="Período anterior" style={{ ...plain, width: 44, height: 38, fontSize: 24 }}>‹</button>
          <span style={{ fontSize: 14.5, fontWeight: 600, color: T.text }}>{r.t}</span>
          <button onClick={() => setOff(off + 1)} disabled={off >= 0} aria-label="Próximo período" style={{ ...plain, width: 44, height: 38, fontSize: 24, opacity: off >= 0 ? 0.2 : 1 }}>›</button>
        </div>
        <button onClick={() => go("det", side === "out" ? "categorias" : "extrato")} aria-label={`${side === "out" ? "Despesas" : "Renda"}: ${brl(total)}`}
          style={{ ...plain, display: "block", position: "relative", margin: "0 auto", width: `clamp(120px, calc(100dvh - 584px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)), 280px)`, aspectRatio: "1" }}>
          <svg viewBox="0 0 200 200" style={{ width: "100%", height: "100%", display: "block", transform: "rotate(-90deg)" }} aria-hidden="true">
            <circle cx="100" cy="100" r="78" fill="none" stroke={T.track} strokeWidth="26" />
            {total > 0 && all.map(([c, v], k) => {
              const len = (v / total) * C, from = acc; acc += len;
              const gap = all.length > 1 && len > 5 ? 2.5 : 0;
              return <circle key={c} className="cxd-arc" cx="100" cy="100" r="78" fill="none" stroke={CXD_COLORS[k % CXD_COLORS.length]} strokeWidth="26" strokeDasharray={`${Math.max(0.5, len - gap)} ${C}`} strokeDashoffset={-from} />;
            })}
          </svg>
          <span style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 24, fontWeight: 700, color: T.text, fontVariantNumeric: "tabular-nums" }}>{cx2Brl0(total)}</span>
            <span style={{ fontSize: 12, color: T.muted }}>{list.length === 0 ? "nada lançado" : `${list.length} ${list.length === 1 ? "lançamento" : "lançamentos"}`}</span>
          </span>
        </button>
        <button onClick={onLancar} aria-label="Lançar" style={{ ...plain, position: "absolute", right: 12, bottom: 12, width: 56, height: 56, borderRadius: "50%", background: T.accent, color: T.onAccent || "#04121f", fontSize: 32, lineHeight: 1, fontWeight: 500, boxShadow: "0 5px 14px rgba(0,0,0,.5)" }}>+</button>
      </div>

      <div style={{ height: 114, margin: "6px 0", border: `1px solid ${cxdLine}`, background: cxdBg }}>
        {rows.length === 0 && <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13.5, color: T.muted }}>{side === "out" ? "Nenhuma despesa neste período" : "Nenhuma renda neste período"}</div>}
        {rows.map(([c, v, more], k) => (
          <button key={c} onClick={() => go("det", side === "out" ? "categorias" : "extrato")} style={{ ...plain, width: "100%", height: 37, display: "flex", alignItems: "center", gap: 9, padding: "0 11px", borderTop: k ? `1px solid ${T.border}66` : "none" }}>
            <span aria-hidden="true" style={{ width: 11, height: 11, borderRadius: "50%", background: more ? T.muted : CXD_COLORS[k % CXD_COLORS.length], flex: "none" }} />
            <span style={{ flex: 1, minWidth: 0, textAlign: "left", fontSize: 14.5, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{more ? "" : `${CAT_ICON[c] || "•"} `}{c}</span>
            <span style={{ fontSize: 13, color: T.muted, fontVariantNumeric: "tabular-nums" }}>{Math.round((v / total) * 100)}%</span>
            <span style={{ minWidth: 78, textAlign: "right", fontSize: 14.5, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{cx2Brl0(v)}</span>
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 6 }}>
        {mini(multi ? `Faturas (${m.fats.length})` : f ? (late ? "Fatura atrasada" : `Fatura ${cx2Short(f.show.due)}`) : "Cartão", f ? cx2Brl0(fTot) : "Cadastrar", late ? T.danger : T.gold, () => (f ? go("fatura") : go("det", "contas")))}
        {mini("Dívida total", cx2Brl0(m.dt), m.dt > 0 ? T.danger : T.good, () => go("inimigo"))}
        {mini("Livre por dia", m.livre != null ? cx2Brl0(m.livre) : "Configurar", m.livre == null ? T.muted : m.livre < 0 ? T.danger : T.good, () => (m.livre != null ? go("livre") : go("det", "ajustes")))}
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
        {[["extrato", "Extrato"], ["contas", "Contas"], ["ajustes", "Ajustes"]].map(([k, lb]) => (
          <button key={k} onClick={() => go("det", k)} style={{ ...plain, flex: 1, height: 32, border: `1px solid ${cxdLine}`, color: T.text, fontSize: 13, fontWeight: 600 }}>{lb}</button>
        ))}
      </div>
    </div>
  );
}

'''
s = s[:i] + PANEL + s[j:]

# 2. a tela principal do Caixa passa a ser o painel
i = s.index('      <CaixaScene m={m} today={today} go={go} />')
i = s.rindex('  return (', 0, i)
j = s.index('\n}\n', i)
s = s[:i] + '  return <CaixaPainel m={m} finance={finance} today={today} go={go} onLancar={onLancar} />;' + s[j:]

# 3. toque com resposta: afunda e dispara 130 ms depois
PRESS = r'''/* toque com resposta: o botão afunda e a ação sai 130 ms depois; um segundo toque nesse meio-tempo é ignorado */
(function pressDelay() {
  const css = document.createElement("style");
  css.textContent = "button{transition:scale .13s ease-out,filter .13s ease-out}button.rb-press{scale:.94;filter:brightness(1.25)}@media (prefers-reduced-motion:reduce){button.rb-press{scale:1}}";
  document.head.appendChild(css);
  const wait = new WeakSet(), pass = new WeakSet();
  document.addEventListener("click", (ev) => {
    const b = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if (!b || b.disabled) return;
    if (pass.has(b)) { pass.delete(b); return; }
    if (!ev.isTrusted || ev.detail === 0) return; /* teclado e leitor de tela: sem espera */
    ev.preventDefault(); ev.stopPropagation();
    if (wait.has(b)) return;
    wait.add(b); b.classList.add("rb-press");
    setTimeout(() => { wait.delete(b); b.classList.remove("rb-press"); if (b.isConnected && !b.disabled) { pass.add(b); b.click(); pass.delete(b); } }, 130);
  }, true);
})();

'''
a = 'const root = ReactDOM.createRoot(document.getElementById("root"));'
assert s.count(a) == 1
s = s.replace(a, PRESS + a)
open(p, 'w', encoding='utf-8').write(s)
print('ok', len(s))
