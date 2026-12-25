"""v77 (sobre a v76): Perfil mais claro. Uma pergunta por faixa: quem sou, como está a árvore, no que preciso crescer."""
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:90],s.count(a)); s=s.replace(a,b)
rep('<PerfilCena state={state} nfDays={nfDays}','<PerfilCena state={state} nfDays={nfDays} lvl={lvl} rank={rank} title={title} into={into} need={need}')
rep('function PerfilCena({ state, nfDays, onFolha, onAttr }) {','function PerfilCena({ state, nfDays, lvl, rank, title, into, need, onFolha, onAttr }) {')
i=s.index('function PerfilCena('); 
def dentro(a,b,n):
    global s
    x=s.index(a,i); y=s.index(b,x); s=s[:x]+n+s[y:]
dentro('  const [ver, setVer]','  const gl = useRef','''  const [cmp, setCmp] = useState(false);
  const compara = !!foto && cmp;
  const [div, setDiv] = useState(0.5);
  const alvo = useRef({}); alvo.current = { antes: e0, hoje: est, div: compara ? div : 0 };
''')
dentro('  const hojeV =','  const s = state.lastWeekSummary','')
dentro('  const seca =','  return (\n    <V3Tela','')
dentro('  return (\n    <V3Tela aba="profile"','/* ==================== fim das telas','''  const maior = Math.max(...CORE_ATTRS.map((a) => state.attrs[a] || 0));
  return (
    <V3Tela aba="profile" inteiro atras={<div className="a" style={{ inset: -20, background: `url(${arvorePintura(est)}) 50% 50%/cover`, filter: "blur(14px) brightness(.3)" }} />}
      topo={
        <button className="a s" onClick={() => onFolha("levels")} aria-label={`${state.heroName || "Herói sem nome"}, nível ${lvl}. Ver os níveis`} style={{ left: 18, top: 10, width: 236 }}>
          <span className="gt corta" style={{ display: "block", fontSize: 30, lineHeight: "32px" }}>{state.heroName || "Herói sem nome"}</span>
          <span className="corta" style={{ display: "block", fontSize: 15, lineHeight: "19px", fontWeight: 600 }}>Nível {lvl}, Rank {rank}, {title}</span>
          <span style={{ display: "block", height: 7, marginTop: 6, background: "#fff3", borderRadius: 4 }}><span style={{ display: "block", height: 7, borderRadius: 4, width: `${Math.min(100, (into / need) * 100)}%`, background: "linear-gradient(90deg,#e2470f,#ffb02e)" }} /></span>
          <span style={{ display: "block", fontSize: 14, lineHeight: "19px", color: "#dcd2c0" }}>Faltam {need - into} XP para o nível {lvl + 1}</span>
        </button>}>
      <div ref={caixa} className="a" style={{ left: 0, top: 0, width: 390, height: 560, overflow: "hidden", background: "#0c101e" }}>
        {semGl && <img src={arvorePintura(est)} alt="" className="a" style={{ width: 390, height: 560, objectFit: "cover", objectPosition: "50% 100%" }} />}
        <canvas ref={gl} width="780" height="1120" className="a" aria-hidden="true" style={{ left: 0, top: 0, width: 390, height: 560, display: semGl ? "none" : "block" }} />
        <V3Vida h={560} opt={{ w: 390, h: 560, cume: [-300, -300], chao: 300, sempreNoite: 1 }} />
        <div className="a" style={{ inset: 0, background: "linear-gradient(#060a14d0,#060a1488 16%,#0000 28%,#0000 66%,#060a14f0)" }} />
        {!compara && <button className="a" aria-label={`Árvore no estágio ${est} de 60. Ver os estágios`} onClick={() => onFolha("tree")} style={{ left: 0, top: 120, width: 390, height: 330 }} />}
        {compara && (<>
          <div className="a" style={{ left: 390 * div - 2, top: 120, width: 4, height: 410, background: "linear-gradient(90deg,#2a1b10,#a87b45 45%,#2a1b10)", boxShadow: "0 0 12px #000" }} />
          <button className="a" aria-label="Arraste para comparar antes e hoje" onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) arrasta(e); }}
            onKeyDown={(e) => { if (e.key === "ArrowLeft") setDiv((d) => Math.max(0.08, d - 0.05)); if (e.key === "ArrowRight") setDiv((d) => Math.min(0.92, d + 0.05)); }}
            style={{ left: 390 * div - 24, top: 330, width: 48, height: 48, zIndex: 4, touchAction: "none", borderRadius: "50%", background: "radial-gradient(circle at 38% 30%,#7a7a80,#2c2b30 70%)", boxShadow: "0 0 0 2px #15131a,0 0 22px #ffb34788", textAlign: "center", fontSize: 21, fontWeight: 700, lineHeight: "46px" }}>‹ ›</button>
          <div className="lb" style={{ left: 18 }}><b>{v3Data(addDays(foto.week, 6))}</b>Estágio {e0}</div>
          <div className="lb" style={{ right: 18, textAlign: "right" }}><b style={{ color: "#ffb85c" }}>Hoje</b>Estágio {est}</div>
        </>)}
        {!compara && <div className="lb" style={{ left: 18, width: foto ? 230 : 354, pointerEvents: "none" }}><b>Árvore {est} de 60</b>{(state.finals || []).length ? "Cresce a cada marco cumprido" : "Começa a crescer com o primeiro objetivo final"}</div>}
      </div>
      {foto && <button className="lk a s" style={compara ? { left: 0, right: 0, margin: "0 auto", width: 120, textAlign: "center", top: 422, zIndex: 4 } : { right: 18, top: 474, zIndex: 4 }} onClick={() => setCmp(!cmp)}>{compara ? "Parar de comparar" : "Comparar com antes"}</button>}
      <div className="a" style={{ left: 10, width: 370, top: 528, height: 250, background: "url(arte/pergaminho.webp) 0 0/100% 100%", color: "#26161a", filter: "drop-shadow(0 -4px 14px #000b)", zIndex: 3 }}>
        {compara ? (
          <div className="a" style={{ left: 24, right: 24, top: 18 }}>
            <div className="row" style={{ gridTemplateColumns: "minmax(0,1fr) 110px 90px", color: "#5c3f33" }}><span>Resultado</span><span style={{ textAlign: "right" }}>Semana passada</span><span style={{ textAlign: "right" }}>Esta semana</span></div>
            {L.slice(0, 3).map(([n, a, b], k) => <div key={n} className="row" style={{ gridTemplateColumns: "minmax(0,1fr) 110px 90px", height: 38, fontSize: 16 }}><span>{["Metas cumpridas", "Páginas do diário", "XP ganho"][k]}</span><s style={{ fontSize: 18 }}>{a == null ? "sem dado" : a}</s><b style={{ fontSize: 20 }}>{b}</b></div>)}
          </div>
        ) : (
          <button className="a" style={{ left: 20, right: 20, top: 12, width: 330 }} onClick={onAttr} aria-label={`Seus atributos: ${CORE_ATTRS.map((a) => `${a}, ${state.attrs[a] || 0} pontos`).join("; ")}. Ver o que cada um mede`}>
            {CORE_ATTRS.map((a) => { const v = state.attrs[a] || 0; return (
              <span key={a} style={{ display: "grid", gridTemplateColumns: "88px 1fr 76px", alignItems: "center", gap: 10, height: 36, fontSize: 16, fontWeight: 600 }}>
                <span>{a}</span><span style={{ height: 9, borderRadius: 5, background: "#26161a26", overflow: "hidden" }}><span style={{ display: "block", height: 9, borderRadius: 5, width: `${(v / Math.max(100, maior)) * 100}%`, background: v === maior && v > 0 ? "#b05a10" : "#c98a34" }} /></span><span style={{ textAlign: "right", fontWeight: 700, whiteSpace: "nowrap" }}>{v} pontos</span>
              </span>); })}
          </button>
        )}
        <div className="a" style={{ left: 24, right: 24, bottom: 6, display: "flex", justifyContent: "space-between" }}>
          {[["evo", "Evolução"], ["stats", "Números"], ["cfg", "Ajustes"]].map(([id, n]) => <button key={id} className="lk" style={{ fontSize: 16, padding: "0 6px" }} onClick={() => onFolha(id)}>{n}</button>)}
        </div>
      </div>
    </V3Tela>
  );
}
''')
x=s.index('function V3Estrela('); y=s.index('function PerfilCena(',x); s=s[:x]+s[y:]
open(p,'w',encoding='utf-8').write(s); print('v77 ok')
