/* ==================== PLANILHA DO TRADE (v82): uma linha por dia útil de 2027 ====================
   As linhas são as próprias operações do diário de trading; os dias sem operação ficam em trading.dias. */
const PL_ANO = "2027", PL_INI = "2027-01-02", PL_FIM = "2027-12-31";
/* feriados da bolsa americana em 2027: o US500 não abre ou fecha mais cedo */
const PL_FERIADO = { "2027-01-18": "Martin Luther King", "2027-02-15": "Dia dos Presidentes", "2027-03-26": "Sexta-feira Santa", "2027-05-31": "Memorial Day", "2027-06-18": "Juneteenth", "2027-07-05": "Independência dos EUA", "2027-09-06": "Dia do Trabalho", "2027-11-25": "Ação de Graças", "2027-12-24": "Natal" };
const plDias = (mk) => {
  const out = [];
  for (let d = 1; d <= daysIn(mk); d++) { const k = `${mk}-${String(d).padStart(2, "0")}`, w = parseKey(k).getDay(); if (w > 0 && w < 6 && k >= PL_INI && k <= PL_FIM) out.push(k); }
  return out;
};
const plNum = (v) => (v == null || v === "" || !isFinite(Number(v)) ? "" : String(v).replace(".", ","));
const plR = (v) => (v == null || !isFinite(Number(v)) ? "" : `${Number(v) > 0 ? "+" : Number(v) < 0 ? "−" : ""}${plNum(Math.abs(Number(v)))}`);
function PlEditor({ t, trd, dia, op, today, onClose, onNova }) {
  const futuro = dia > today, fora = (t.dias || {})[dia] === "nao";
  const [f, setF] = useState({ entrada: plNum(op && op.entrada), stop: plNum(op && op.stop), r: op && op.r != null ? plNum(Math.abs(op.r)) : "", val: op && op.res ? plNum(Math.abs(op.res)) : "", motivo: (op && (op.setup || op.obs)) || "" });
  const [sign, setSign] = useState(op ? ((op.res || op.r || 0) < 0 ? -1 : 1) : 1);
  const [regras, setRegras] = useState(op && op.regras != null ? op.regras : null);
  const [err, setErr] = useState(""), [del, setDel] = useState(false);
  const up = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErr(""); };
  const num = (x) => { const v = x.trim() === "" ? NaN : Number(x.trim().replace(/\s/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".")); return isFinite(v) ? v : null; };
  const lbl = { display: "block", fontSize: 14, color: T.muted, marginTop: 10 }, inp = { ...inputStyle, width: "100%", marginTop: 4, fontSize: 17, minHeight: 44 };
  const seg = (on, c) => ({ minHeight: 46, border: `1px solid ${on ? c : T.border}`, background: on ? `${c}22` : "none", color: on ? c : T.muted, fontWeight: 700, fontSize: 15.5, cursor: "pointer", fontFamily: F.ui });
  const marca = (v) => { const dias = { ...(t.dias || {}) }; if (v) dias[dia] = v; else delete dias[dia]; trd.set({ dias }); };
  const salva = () => {
    const r = num(f.r);
    if (r == null || r < 0) { setErr("Informe o resultado em R. Se saiu no zero, ponha 0."); return; }
    if (regras == null) { setErr("Marque se você seguiu a regra."); return; }
    if (!f.motivo.trim()) { setErr("Escreva o motivo da entrada."); return; }
    const v = num(f.val);
    const it = { date: dia, ativo: (op && op.ativo) || "US500", entrada: num(f.entrada), stop: num(f.stop), r: round2(sign * r), res: v == null ? 0 : round2(sign * Math.abs(v)), regras, setup: f.motivo.trim().slice(0, 160) };
    if (op) trd.edit("ops", op.id, it); else trd.add("ops", it);
    if (fora) marca(null);
    onClose();
  };
  return (
    <MapSheet title={`${V3_DIAS[parseKey(dia).getDay()]}, ${fmtDM(dia)}`} onClose={onClose} backLabel="Voltar à planilha">
      {PL_FERIADO[dia] && <div style={{ fontSize: 15, color: T.gold, marginTop: 4 }}>Feriado nos EUA: {PL_FERIADO[dia]}.</div>}
      {futuro ? <div style={{ fontSize: 16, lineHeight: 1.45, marginTop: 6 }}>Este dia ainda não chegou.</div> : (<>
        <div role="group" aria-label="Resultado" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 10 }}>
          <button aria-pressed={sign === 1} onClick={() => setSign(1)} style={seg(sign === 1, T.good)}>Ganho</button>
          <button aria-pressed={sign === -1} onClick={() => setSign(-1)} style={seg(sign === -1, T.danger)}>Perda</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <label style={lbl}>Entrada<input value={f.entrada} onChange={up("entrada")} inputMode="decimal" placeholder="preço" style={inp} /></label>
          <label style={lbl}>Stop<input value={f.stop} onChange={up("stop")} inputMode="decimal" placeholder="preço" style={inp} /></label>
          <label style={lbl}>Resultado em R<input id="pl-r" value={f.r} onChange={up("r")} inputMode="decimal" placeholder="1,5" style={inp} /></label>
          <label style={lbl}>Valor em {t.moeda === "BRL" ? "R$" : "US$"}, opcional<input value={f.val} onChange={up("val")} inputMode="decimal" placeholder="0,00" style={inp} /></label>
        </div>
        <label style={lbl}>Motivo da entrada<input id="pl-m" value={f.motivo} onChange={up("motivo")} placeholder="por que você entrou" style={inp} /></label>
        <div style={lbl}>Seguiu a regra?</div>
        <div role="group" aria-label="Seguiu a regra" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 4 }}>
          <button aria-pressed={regras === true} onClick={() => { setRegras(true); setErr(""); }} style={seg(regras === true, T.good)}>Sim</button>
          <button aria-pressed={regras === false} onClick={() => { setRegras(false); setErr(""); }} style={seg(regras === false, T.gold)}>Não</button>
        </div>
        {err && <div role="alert" style={{ color: T.danger, fontSize: 15, marginTop: 8 }}>{err}</div>}
        <button onClick={salva} style={{ ...btnPrimary, width: "100%", minHeight: 48, marginTop: 12, fontSize: 16 }}>Salvar na planilha</button>
      </>)}
      {op ? (
        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          <button onClick={onNova} style={{ ...seg(false), flex: 1, color: T.text }}>+ outra neste dia</button>
          <button onClick={() => { if (!del) { setDel(true); return; } trd.remove("ops", op.id); onClose(); }} style={{ ...seg(false), flex: 1, color: T.danger }}>{del ? "Toque de novo para apagar" : "Apagar"}</button>
        </div>
      ) : <button onClick={() => { marca(fora ? null : "nao"); onClose(); }} style={{ ...seg(false), width: "100%", marginTop: 8, color: T.text }}>{fora ? "Voltar a contar este dia" : futuro ? "Não vou operar neste dia" : "Não operei neste dia"}</button>}
    </MapSheet>
  );
}
function TdPlanilha({ t, trd, today, onClose }) {
  const mk0 = today.slice(0, 4) === PL_ANO ? today.slice(0, 7) : today < PL_INI ? `${PL_ANO}-01` : `${PL_ANO}-12`;
  const [mk, setMk] = useState(mk0), [ed, setEd] = useState(null);
  const lista = useRef(null);
  const dias = plDias(mk), D = t.dias || {};
  useEffect(() => { const el = lista.current && lista.current.querySelector("[data-hoje]"); if (lista.current) lista.current.scrollTop = el ? Math.max(0, el.offsetTop - 120) : 0; }, [mk]);
  const doDia = (k) => t.ops.filter((o) => o.date === k).sort(tdCmp);
  const ops = t.ops.filter((o) => o.date && o.date.slice(0, 7) === mk);
  const abertos = dias.filter((k) => !PL_FERIADO[k] && D[k] !== "nao").length;
  const comOp = new Set(ops.map((o) => o.date)).size;
  const somaR = round2(ops.reduce((a, o) => a + (Number(o.r) || 0), 0));
  const reg = ops.filter((o) => o.regras === true).length, regN = ops.filter((o) => o.regras != null).length;
  const cols = "74px 66px 62px 46px 42px minmax(0,1fr)", cel = { borderLeft: `1px solid ${T.border}88`, padding: "0 6px", display: "flex", alignItems: "center", minWidth: 0, overflow: "hidden", whiteSpace: "nowrap" };
  const c = (v) => (Number(v) > 0 ? T.good : Number(v) < 0 ? T.danger : T.text);
  const sem = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  return ReactDOM.createPortal(
    <div role="dialog" aria-label="Planilha do trade" style={{ position: "fixed", inset: 0, zIndex: 56, background: T.bg, color: T.text, fontFamily: F.ui, display: "flex", flexDirection: "column", padding: "calc(env(safe-area-inset-top, 0px) + 6px) 0 env(safe-area-inset-bottom, 0px)" }}>
      <div style={{ display: "flex", alignItems: "center", padding: "0 6px 0 14px" }}>
        <h2 style={{ flex: 1, margin: 0, fontSize: 21, fontWeight: 700 }}>Planilha de {PL_ANO}</h2>
        <button onClick={onClose} style={{ minHeight: 46, padding: "0 12px", background: "none", border: "none", color: T.accentSoft, fontFamily: F.ui, fontSize: 16, fontWeight: 700, cursor: "pointer" }}>Fechar</button>
      </div>
      <div role="group" aria-label="Mês" style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 4, padding: "0 10px" }}>
        {MONTH_SHORT.map((m, i) => { const k = `${PL_ANO}-${String(i + 1).padStart(2, "0")}`, on = k === mk; return <button key={k} aria-pressed={on} onClick={() => setMk(k)} style={{ minHeight: 40, border: `1px solid ${on ? T.accent : T.border}`, background: on ? T.accent : T.panel, color: on ? T.onAccent : T.text, fontFamily: F.ui, fontSize: 15, fontWeight: 700, cursor: "pointer" }}>{m}</button>; })}
      </div>
      <div style={{ padding: "9px 14px", fontSize: 15, lineHeight: "20px" }}><b>{comOp} de {abertos} dias</b> com operação. {ops.length > 0 ? <>Soma <b style={{ color: c(somaR) }}>{plR(somaR) || "0"}R</b>, regra seguida em {reg} de {regN}.</> : "Toque num dia para preencher."}</div>
      <div style={{ display: "grid", gridTemplateColumns: cols, height: 32, fontSize: 13.5, fontWeight: 700, color: T.muted, background: T.panel, borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}` }}>
        {["Dia", "Entrada", "Stop", "R", "Regra", "Motivo"].map((x, i) => <span key={x} style={{ ...cel, borderLeft: i ? cel.borderLeft : 0, paddingLeft: i === 0 ? 10 : i === 4 ? 2 : 6, fontSize: i === 4 ? 12.5 : 13.5 }}>{x}</span>)}
      </div>
      <div ref={lista} style={{ flex: 1, overflowY: "auto", position: "relative" }}>
        {dias.map((k) => {
          const os = doDia(k), fer = PL_FERIADO[k], nao = D[k] === "nao", h = k === today, w = parseKey(k).getDay();
          return (os.length ? os : [null]).map((o, i) => (
            <button key={o ? o.id : k} data-hoje={h && i === 0 ? "" : undefined} onClick={() => setEd({ dia: k, op: o })} aria-label={`${sem[w]} ${fmtDM(k)}${o ? `, ${plR(o.r)}R` : fer ? ", feriado" : nao ? ", não opera" : ", vazio"}`}
              style={{ display: "grid", gridTemplateColumns: cols, width: "100%", height: 44, padding: 0, border: "none", borderTop: w === 1 && i === 0 ? `2px solid ${T.border}` : `1px solid ${T.border}55`, background: h ? `${T.accent}1f` : "none", color: T.text, fontFamily: F.ui, fontSize: 15, textAlign: "left", cursor: "pointer" }}>
              <span style={{ ...cel, borderLeft: 0, paddingLeft: 10, gap: 5, fontWeight: h ? 700 : 500 }}>{i === 0 && <><b>{k.slice(8)}</b><span style={{ color: h ? T.accentSoft : T.muted, fontSize: 13.5 }}>{h ? "hoje" : sem[w]}</span></>}</span>
              {o ? (<>
                <span style={cel}>{plNum(o.entrada)}</span><span style={cel}>{plNum(o.stop)}</span><b style={{ ...cel, color: c(o.r != null ? o.r : o.res) }}>{o.r != null ? plR(o.r) || "0" : ""}</b>
                <span style={{ ...cel, color: o.regras === false ? T.gold : T.good, fontWeight: 700 }}>{o.regras === true ? "sim" : o.regras === false ? "não" : ""}</span><span style={cel}><span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{o.setup || o.obs || ""}</span></span>
              </>) : fer || nao ? <span style={{ ...cel, gridColumn: "2 / -1", color: T.muted }}>{fer ? `Bolsa fechada: ${fer}` : "Não opera"}</span> : [0, 1, 2, 3, 4].map((x) => <span key={x} style={cel} />)}
            </button>
          ));
        })}
      </div>
      {ed && <PlEditor key={`${ed.dia}${ed.op ? ed.op.id : "n"}`} t={t} trd={trd} dia={ed.dia} op={ed.op} today={today} onClose={() => setEd(null)} onNova={() => setEd({ dia: ed.dia, op: null })} />}
    </div>, document.body);
}

