#!/usr/bin/env python3
"""v73 (aplicar sobre a v72): o Caixa ganha uma cena pintada no mesmo mundo das outras abas.
A dívida é o chefe dentro da caverna, com barra de vida; o baú é o Livre hoje; o pergaminho no poste
é a fatura; a bolsa é o mês. Tocar em cada um abre o mesmo detalhe de antes. Embaixo: próxima ação
numa linha, 4 botões pequenos e o + LANÇAR. Os detalhes (Livre, Fatura, Inimigo, Extrato...) não mudam."""
import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()

def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:120], s.count(a))
    s = s.replace(a, b)

H = 'env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)'

SCENE = r'''/* ===== Caixa: a caverna do Inimigo (mesmo mundo da cena do Status) ===== */
const CXS_CSS = `
@keyframes cxsEye{0%,100%{opacity:.75}50%{opacity:1}}
.cxs-eye{animation:cxsEye 2.6s ease-in-out infinite}
@keyframes cxsBreath{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-2px) scale(1.012)}}
.cxs-boss{transform-box:fill-box;transform-origin:50% 100%;animation:cxsBreath 4.2s ease-in-out infinite}
@media (prefers-reduced-motion: reduce){.cxs-eye,.cxs-boss{animation:none}}
`;
function CaixaScene({ m, today, go }) {
  const now = new Date();
  const P = campPalette(now.getHours());
  const f = m.fat;
  const multi = m.fats && m.fats.length > 1;
  const fTot = multi ? round2(m.fats.reduce((a, x) => a + x.show.total, 0)) : f ? f.show.total : 0;
  const fDue = multi ? m.fats.some((x) => x.isDue) : f && f.isDue;
  const fLate = multi ? m.fats.some((x) => x.isDue && x.show.overdue) : f && f.isDue && f.show.overdue;
  const hp = m.peak > 0 ? Math.max(0, Math.min(1, m.dt / m.peak)) : m.dt > 0 ? 1 : 0;
  const dPct = Math.round((1 - hp) * 100);
  const livreOk = m.livre != null;
  const alive = m.dt > 0;
  const tag = (extra) => ({ position: "absolute", transform: "translateX(-50%)", padding: "3px 8px 4px", background: "linear-gradient(180deg, rgba(20,16,40,.9), rgba(10,8,22,.9))", border: "1px solid #b8873b", boxShadow: "0 4px 12px rgba(0,0,0,.5)", fontFamily: F.ui, textAlign: "center", lineHeight: 1.1, cursor: "pointer", whiteSpace: "nowrap", ...extra });
  const tl = { fontSize: 9.5, fontWeight: 700, letterSpacing: 1.4, color: "#e8c47a" };
  const tv = { fontSize: 16, fontWeight: 700, color: "#fff6e0", fontVariantNumeric: "tabular-nums" };
  const hit = (x, y, w, h, label, onClick) => (
    <button onClick={onClick} aria-label={label} style={{ position: "absolute", left: `${(x / 390) * 100}%`, top: `${(y / 600) * 100}%`, width: `${(w / 390) * 100}%`, height: `${(h / 600) * 100}%`, background: "none", border: "none", padding: 0, cursor: "pointer" }} />
  );
  return (
    <div className="scene-box" style={{ margin: "6px auto 6px", width: `min(100%, calc((100dvh - 346px - ''' + H + r''') * 0.65))`, position: "relative" }}>
      <style>{CAMP2_CSS + CXS_CSS}</style>
      <div style={{ position: "relative", width: "100%", aspectRatio: "390 / 600", overflow: "hidden", border: "1px solid #3a3150", boxShadow: "0 10px 30px rgba(0,0,0,.45)" }}>
        <svg viewBox="0 0 390 600" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} aria-hidden="true">
          <defs>
            <linearGradient id="cxSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={P.s[0]} /><stop offset=".55" stopColor={P.s[1]} /><stop offset="1" stopColor={P.s[2]} /></linearGradient>
            <linearGradient id="cxG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={P.g0} /><stop offset="1" stopColor={P.g1} /></linearGradient>
            <linearGradient id="cxRock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3350" /><stop offset="1" stopColor="#15111f" /></linearGradient>
            <radialGradient id="cxMaw" cx=".5" cy=".75" r=".7"><stop offset="0" stopColor={alive ? "#3a0a14" : "#4a3a1a"} /><stop offset=".6" stopColor="#0a0410" /><stop offset="1" stopColor="#020104" /></radialGradient>
            <radialGradient id="cxEye" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#ffd0c0" /><stop offset=".35" stopColor="#ff3b2e" /><stop offset="1" stopColor="#ff3b2e" stopOpacity="0" /></radialGradient>
            <radialGradient id="cxGold" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#ffd45a" stopOpacity=".55" /><stop offset="1" stopColor="#ffd45a" stopOpacity="0" /></radialGradient>
            <linearGradient id="cxWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a34" /><stop offset="1" stopColor="#3d2413" /></linearGradient>
            <linearGradient id="cxMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f5d98a" /><stop offset="1" stopColor="#8a6a1e" /></linearGradient>
            <linearGradient id="cxChest" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9a6234" /><stop offset="1" stopColor="#4a2a14" /></linearGradient>
            <linearGradient id="cxFo" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#e2470f" /><stop offset=".6" stopColor="#ff8a1f" /><stop offset="1" stopColor="#ffd36a" /></linearGradient>
            <linearGradient id="cxPaper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efe0b8" /><stop offset="1" stopColor="#c9b27c" /></linearGradient>
            <filter id="cxBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
            <clipPath id="cxCave"><path d="M 118 452 C 114 350 140 262 196 250 C 252 262 278 350 274 452 Z" /></clipPath>
          </defs>
          <rect width="390" height="600" fill="url(#cxSky)" />
          {P.stars > 0 && <g fill="#fff" opacity={P.stars * 0.8}>{[[30, 40], [80, 22], [140, 60], [250, 30], [330, 54], [370, 18], [200, 14], [60, 90]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 0.9 : 1.4} />)}</g>}
          <circle cx="56" cy="150" r="14" fill={P.orb} opacity=".9" />
          <path d="M -10 230 L 40 170 L 90 200 L 150 130 L 210 176 L 270 120 L 330 170 L 400 140 L 400 300 L -10 300 Z" fill={P.m2} opacity=".9" />
          {/* paredão e a boca da caverna */}
          <path d="M -10 470 L -10 250 L 30 214 L 76 236 L 120 196 L 170 176 L 226 182 L 268 204 L 318 190 L 360 224 L 400 214 L 400 470 Z" fill="url(#cxRock)" />
          <path d="M 120 196 L 170 176 L 226 182 L 268 204 L 250 214 L 200 196 L 150 206 Z" fill="#5a5078" opacity=".5" />
          <path d="M 30 214 L 76 236 L 60 252 L 20 240 Z M 318 190 L 360 224 L 340 236 L 300 214 Z" fill="#5a5078" opacity=".35" />
          <path d="M 110 456 C 104 346 134 250 196 238 C 258 250 288 346 282 456 Z" fill="#0d0a16" />
          <path d="M 118 452 C 114 350 140 262 196 250 C 252 262 278 350 274 452 Z" fill="url(#cxMaw)" />
          {/* o Inimigo: tamanho e brilho pelo quanto da dívida ainda resta */}
          {alive && (
            <g clipPath="url(#cxCave)">
              <g className="cxs-boss" transform={`translate(196 452) scale(${(0.72 + 0.28 * hp).toFixed(3)}) translate(-196 -452)`}>
                <path d="M 120 460 C 128 400 150 372 172 364 C 166 340 168 318 180 306 L 166 268 L 186 296 C 192 292 200 292 206 296 L 226 268 L 212 306 C 224 318 226 340 220 364 C 242 372 264 400 272 460 Z" fill="#06030a" stroke="#4a1f3a" strokeWidth="1.4" />
                <path d="M 166 268 L 186 296 L 180 306 Z M 226 268 L 206 296 L 212 306 Z" fill="#1a0f22" />
                <g className="cxs-eye" opacity={(0.45 + 0.55 * hp).toFixed(2)}>
                  <ellipse cx="184" cy="326" rx="16" ry="10" fill="url(#cxEye)" />
                  <ellipse cx="208" cy="326" rx="16" ry="10" fill="url(#cxEye)" />
                  <path d="M 177 324 L 190 322 L 188 328 Z M 215 324 L 202 322 L 204 328 Z" fill="#fff1e8" />
                </g>
                <path d="M 182 350 L 186 358 L 190 350 L 194 358 L 198 350 L 202 358 L 206 350 L 210 358" stroke="#7a2a2a" strokeWidth="1.4" fill="none" opacity=".8" />
              </g>
              {/* correntes: as parcelas que ainda prendem você a ele */}
              <g stroke="#8d879c" strokeWidth="2.2" fill="none" strokeDasharray="5 3" opacity=".75">
                <path d="M 120 400 Q 150 380 176 372" />
                <path d="M 272 400 Q 242 380 216 372" />
              </g>
            </g>
          )}
          {!alive && <ellipse cx="196" cy="420" rx="60" ry="40" fill="#ffd45a" opacity=".25" filter="url(#cxBlur)" />}
          {/* tochas na entrada */}
          {[[104, 392], [288, 392]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d="M -2 6 L 2 6 L 2.6 40 L -2.6 40 Z" fill="#2a2433" />
              <path d="M -7 0 L 7 0 L 5 7 L -5 7 Z" fill="#3a3346" />
              <ellipse cx="0" cy="-8" rx="16" ry="18" fill="#ff9a3c" opacity=".3" filter="url(#cxBlur)" />
              <path className="c2-f1" d="M 0 0 C -7 -2 -7 -10 -2 -15 C -3 -10 2 -10 1 -20 C 7 -14 8 -5 0 0 Z" fill="url(#cxFo)" style={{ animationDelay: `${-i * 0.4}s` }} />
              <path className="c2-f3" d="M 0 -1 C -1.8 -2 -1.6 -5 0 -7 C 1.6 -5 1.8 -2 0 -1 Z" fill="#fffbe0" />
            </g>
          ))}
          {/* chão */}
          <path d="M -10 452 Q 100 436 200 448 T 400 440 L 400 600 L -10 600 Z" fill="url(#cxG)" />
          <g fill={P.pine}>{[[16, 470], [40, 476], [352, 468], [378, 474]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}><path d="M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z" /></g>
          ))}</g>
          {/* o herói de frente para a caverna */}
          <g transform="translate(112 560)">
            <ellipse cx="0" cy="4" rx="22" ry="5" fill="#000" opacity=".45" />
            <path className="c2-cape" d="M -15 2 C -18 -26 -12 -50 0 -58 C 12 -50 18 -26 15 2 Z" fill="#0d0b18" />
            <path d="M -9 -50 C -10 -66 10 -66 9 -50 C 6 -46 -6 -46 -9 -50 Z" fill="#141126" />
            <path d="M 10 -26 L 34 -64" stroke="#cfd6e6" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 6 -22 L 14 -30" stroke="#b8873b" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* baú: o Livre hoje */}
          <g transform="translate(222 556)">
            <ellipse cx="0" cy="18" rx="34" ry="7" fill="#000" opacity=".5" />
            {livreOk && m.livre > 0 && <ellipse cx="0" cy="-8" rx="34" ry="18" fill="url(#cxGold)" />}
            <path d="M -26 -2 L 26 -2 L 26 16 L -26 16 Z" fill="url(#cxChest)" />
            <g transform="rotate(-16 -27 -3)"><path d="M -27 -3 C -27 -22, 27 -22, 27 -3 Z" fill="#b0743c" stroke="url(#cxMetal)" strokeWidth="1.8" /></g>
            {livreOk && m.livre > 0 && <g fill="#f8d65a"><circle cx="-12" cy="-4" r="3.6" /><circle cx="-3" cy="-6.5" r="3.6" /><circle cx="7" cy="-4.4" r="3.6" /><circle cx="15" cy="-3" r="3" /><circle cx="2" cy="-2.6" r="3.2" /></g>}
            <rect x="-26" y="-2" width="52" height="3.4" fill="url(#cxMetal)" />
            <rect x="-18" y="-2" width="4" height="18" fill="url(#cxMetal)" /><rect x="14" y="-2" width="4" height="18" fill="url(#cxMetal)" />
            <rect x="-4.6" y="2" width="9.2" height="8.6" rx="1.6" fill="url(#cxMetal)" /><circle cx="0" cy="5.6" r="1.5" fill="#3d2413" />
          </g>
          {/* poste com o pergaminho: a fatura */}
          <g transform="translate(330 512)">
            <ellipse cx="0" cy="62" rx="18" ry="4" fill="#000" opacity=".45" />
            <rect x="-3" y="-10" width="6" height="72" fill="url(#cxWood)" />
            <path d="M -24 0 L 24 0 L 22 44 L -22 44 Z" fill="url(#cxPaper)" />
            <rect x="-26" y="-4" width="52" height="7" rx="3.5" fill="#a88a5a" /><rect x="-26" y="41" width="52" height="7" rx="3.5" fill="#a88a5a" />
            <g stroke="#6b5a3a" strokeWidth="1.4" opacity=".7"><line x1="-15" y1="12" x2="15" y2="12" /><line x1="-15" y1="19" x2="13" y2="19" /><line x1="-15" y1="26" x2="10" y2="26" /></g>
            <circle cx="10" cy="34" r="6" fill={fLate ? "#d43b3b" : fDue ? "#c8962a" : "#8a3a3a"} />
          </g>
          {/* bolsa de moedas: o mês */}
          <g transform="translate(40 566)">
            <ellipse cx="0" cy="10" rx="16" ry="4" fill="#000" opacity=".45" />
            <path d="M -13 8 C -16 -6 -8 -14 -4 -16 L 4 -16 C 8 -14 16 -6 13 8 Z" fill="#6a4a2a" />
            <path d="M -6 -16 C -4 -20 4 -20 6 -16" stroke="#b8873b" strokeWidth="2" fill="none" />
            <circle cx="0" cy="-2" r="3.2" fill="#f8d65a" />
          </g>
        </svg>

        {/* barra de vida do Inimigo */}
        <button className="sc-rise" onClick={() => go("inimigo")} aria-label={`Inimigo: dívida total ${cx2Brl0(m.dt)}`}
          style={{ position: "absolute", left: "4%", right: "4%", top: "2.6%", padding: "7px 12px 8px", background: "linear-gradient(180deg, rgba(20,16,40,.9), rgba(10,8,22,.9))", border: `1px solid ${alive ? "#7a2a3a" : "#b8873b"}`, boxShadow: "0 6px 18px rgba(0,0,0,.5)", fontFamily: F.ui, textAlign: "left", cursor: "pointer" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ ...tl, color: alive ? "#ff8a8a" : "#e8c47a" }}>{alive ? "INIMIGO · DÍVIDA TOTAL" : "INIMIGO DERROTADO"}</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: "#e8c47a" }}>{alive ? `${dPct}% derrotado` : "✓"}</span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, color: alive ? "#fff1ee" : "#e8c47a", lineHeight: 1.1, margin: "2px 0 5px", fontVariantNumeric: "tabular-nums" }}>{cx2Brl0(m.dt)}</div>
          <div style={{ height: 7, background: "#1a0a12", border: "1px solid #4a1f2a", position: "relative" }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${hp * 100}%`, background: "linear-gradient(90deg, #8a0f1f, #e23b3b)", boxShadow: "0 0 8px #e23b3b88" }} />
          </div>
        </button>

        {hit(150, 250, 92, 200, "Inimigo", () => go("inimigo"))}

        {/* etiquetas dos objetos */}
        <button className="sc-rise" onClick={() => (livreOk ? go("livre") : go("det", "ajustes"))} aria-label="Livre hoje" style={tag({ left: `${(222 / 390) * 100}%`, top: `${(488 / 600) * 100}%` })}>
          <div style={tl}>LIVRE HOJE</div>
          <div style={{ ...tv, color: livreOk ? (m.livre < 0 ? "#ff8a8a" : "#fff6e0") : "#a89ec0", fontSize: livreOk ? 16 : 12 }}>{livreOk ? <>{cx2Brl0(m.livre)}<span style={{ fontSize: 11 }}>/dia</span></> : "configurar"}</div>
        </button>
        {hit(186, 530, 74, 50, "Livre hoje", () => (livreOk ? go("livre") : go("det", "ajustes")))}

        <button className="sc-rise" onClick={() => (f ? go("fatura") : go("det", "contas"))} aria-label="Fatura" style={tag({ left: `${(330 / 390) * 100}%`, top: `${(446 / 600) * 100}%`, borderColor: fLate ? "#d43b3b" : "#b8873b" })}>
          <div style={{ ...tl, color: fLate ? "#ff8a8a" : "#e8c47a" }}>{multi ? `FATURAS · ${m.fats.length}` : f ? (f.isDue ? (f.show.overdue ? "ATRASADA" : `VENCE ${cx2Short(f.show.due)}`) : `FATURA ${monthShort(f.show.key).toUpperCase()}`) : "CARTÃO"}</div>
          <div style={{ ...tv, color: fLate ? "#ff8a8a" : fDue ? "#ffd36a" : "#fff6e0" }}>{f ? cx2Brl0(fTot) : "—"}</div>
        </button>
        {hit(300, 500, 64, 80, "Fatura", () => (f ? go("fatura") : go("det", "contas")))}

        <button className="sc-rise" onClick={() => go("det", "extrato")} aria-label="Mês" style={tag({ left: `${(48 / 390) * 100}%`, top: `${(500 / 600) * 100}%`, padding: "2px 6px 3px" })}>
          <div style={tl}>{monthShort(today.slice(0, 7)).toUpperCase()}</div>
          <div style={{ ...tv, fontSize: 13 }}>{cx2Brl0(m.mes.total)}</div>
          {m.mes.pixN > 0 && <div style={{ fontSize: 9.5, color: "#ffd36a", fontWeight: 700 }}>{m.mes.pixN} Pix crédito</div>}
        </button>
        {hit(20, 546, 44, 34, "Mês", () => go("det", "extrato"))}
      </div>
    </div>
  );
}

'''
rep('function CaixaV2({ finance, fin, today, onLancar }) {', SCENE + 'function CaixaV2({ finance, fin, today, onLancar }) {')

# tela principal do Caixa: a cena + próxima ação numa linha + 4 botões pequenos + lançar
i = s.index('''  const f = m.fat;
  const livreOk = m.livre != null;
  const ritmoPct''')
j = s.index('\n}\n', i)
s = s[:i] + r'''  return (
    <div>
      <CaixaScene m={m} today={today} go={go} />
      <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "0 auto", width: `min(100%, calc((100dvh - 346px - ''' + H + r''') * 0.65))`, minHeight: 34, padding: "4px 4px 4px 10px", boxSizing: "border-box", border: `1px solid ${m.acao ? T.gold + "88" : T.border}`, background: T.panel }}>
        <span aria-hidden="true" style={{ fontSize: 12, color: T.gold }}>▸</span>
        <span style={{ flex: 1, minWidth: 0, fontSize: 13, fontWeight: 600, color: m.acao ? T.gold : T.muted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.acao ? m.acao.t : "Nada pendente"}</span>
        {m.acao && <button onClick={() => saveC({ acoes: m.c.acoes.map((a) => (a.id === m.acao.id ? { ...a, done: true, doneAt: today } : a)) })}
          style={{ height: 26, padding: "0 10px", background: "rgba(255,201,92,0.08)", border: `1px solid ${T.gold}`, color: T.gold, fontFamily: F.ui, fontWeight: 700, fontSize: 12, letterSpacing: "0.08em", cursor: "pointer" }}>FEITO</button>}
      </div>
      <div style={{ display: "flex", gap: 5, margin: "6px auto 0", width: `min(100%, calc((100dvh - 346px - ''' + H + r''') * 0.65))` }}>
        {[["extrato", "≡", "Extrato"], ["categorias", "◔", "Categorias"], ["contas", "▣", "Contas"], ["ajustes", "⚙", "Ajustes"]].map(([k, ic, lb]) => (
          <button key={k} onClick={() => go("det", k)} aria-label={lb}
            style={{ flex: "1 1 auto", minWidth: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 3, height: 30, padding: "0 4px", background: "transparent", border: `1px solid ${T.border}`, color: T.muted, fontFamily: F.ui, fontSize: 11.5, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", overflow: "hidden" }}>
            <span aria-hidden="true" style={{ fontSize: 12 }}>{ic}</span><span>{lb}</span>
          </button>
        ))}
      </div>
      <button onClick={onLancar} style={{ display: "block", width: `min(100%, calc((100dvh - 346px - ''' + H + r''') * 0.65))`, height: 44, margin: "8px auto 0", background: T.accent, color: T.onAccent || "#04121f", border: "none", fontFamily: F.ui, fontWeight: 700, fontSize: 17, letterSpacing: "0.2em", cursor: "pointer" }}>+ LANÇAR</button>
    </div>
  );''' + s[j:]

open(p, 'w', encoding='utf-8').write(s)
print('ok', len(s))
