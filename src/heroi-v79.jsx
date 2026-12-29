/* ---------- o encapuzado animado (v79): capa, passo e comemoração calculados quadro a quadro ---------- */
const V3H_CAPA='M -9 -12 C -16 2 -18 20 -15 32 L -11 27 L -7 32 L -2 26 L 3 32 L 8 27 L 15 32 C 18 18 14 0 9 -12 Z',V3H_BARRA='M -15 32 L -11 27 L -7 32 L -2 26 L 3 32 L 8 27 L 15 32 L 15.4 29 L 8 23.6 L 3 28.6 L -2 22.6 L -7 28.6 L -11 23.6 L -15.6 29 Z',V3H_LUZ='M -9 -12 C -16 2 -18 20 -15 32 L -12 29 C -14 18 -12 2 -6 -11 Z';
function v3Heroi(g,aura){const NS="http://www.w3.org/2000/svg";
 g.innerHTML=`<ellipse data-k="so" cx="2" cy="33" rx="16" ry="3.6" fill="#000" opacity=".45"/><g data-k="faisca"></g><g data-k="corpo"><g data-k="pes" fill="#0b0a18"><path data-k="p1"/><path data-k="p2"/></g>
 <g data-k="esp"><path d="M 13 -18 L 17 -44" stroke="#b9b2c9" stroke-width="2.2" stroke-linecap="round"/><path data-k="brilho" d="M 13.6 -20 L 17 -44" stroke="#fff6c8" stroke-width="2.2" stroke-linecap="round" opacity="0"/><path d="M 15.4 -37 L 21 -35" stroke="#d9b45a" stroke-width="2.4" stroke-linecap="round"/></g>
 <path data-k="braco" stroke="#2f2750" stroke-width="5" stroke-linecap="round" fill="none"/><circle data-k="mao" r="2.1" fill="#c79a6b"/><path data-k="dentro" fill="#0b0a18"/><path data-k="capa" fill="#1a1630"/><path data-k="barra" fill="#0b0a18" opacity=".55"/><path data-k="luz" fill="${aura}" opacity=".7"/>
 <g data-k="cab"><path d="M -9 -13 C -9 -26, 9 -26, 9 -13 C 6 -9, -6 -9, -9 -13 Z" fill="#241d3d"/><path d="M -9 -13 C -9 -26, 0 -26, 0 -25 C -5 -23, -7 -17, -6 -11 Z" fill="${aura}" opacity=".55"/><ellipse cx="-.5" cy="-15" rx="5" ry="4.6" fill="#0a0814"/><g data-k="olhos"><circle cx="-2.6" cy="-15" r=".9" fill="#ffd9a0"/><circle cx="1.6" cy="-15" r=".9" fill="#ffd9a0"/></g></g>
 <path data-k="pano" fill="#5d1f22"/><path d="M -9 -11 C -3 -7, 3 -7, 9 -11 L 9 -9 C 3 -4, -3 -4, -9 -9 Z" fill="#7a2b2b"/><circle cx="0" cy="-7.4" r="1.7" fill="#f5d98a"/></g>`;
 const e={};g.querySelectorAll('[data-k]').forEach(x=>e[x.dataset.k]=x);
 const p={anda:0,vento:0},s={modo:'parado',meta:-1,passo:0,ant:0,vira:1,pisca:2};const fs=[...Array(10)].map((_,i)=>{const c=document.createElementNS(NS,'circle');c.setAttribute('fill',i%2?'#ffd45a':'#ff9a3c');c.setAttribute('opacity',0);e.faisca.appendChild(c);return c});
 const suave=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
 s.quadro=t=>{const dt=Math.min(.05,t-s.ant);s.ant=t;const al=s.modo==='andar'?1:0,vl=s.modo==='vento'?1:0;p.anda+=(al-p.anda)*Math.min(1,dt*7);p.vento+=(vl-p.vento)*Math.min(1,dt*3);s.passo+=dt*7.6*p.anda;
 const a=p.anda,v=p.vento,m=s.meta<0?-1:t-s.meta;if(m>1.9)s.meta=-1;const up=m<0||m>1.9?0:suave(m/.28)*(1-suave((m-1.45)/.45)),pulo=m>.12&&m<.62?Math.sin((m-.12)/.5*Math.PI)*7:0;
 const raj=.7+.3*Math.sin(t*.6)+.25*Math.sin(t*1.7),amp=.8*raj+a*1.5+v*3.4+up*1,emp=a*3.2+v*7*raj+up*1.5,vel=1.9+a*3.4+v*4.6,resp=Math.sin(t*1.85);
 const W=(x,y)=>{const k=Math.max(0,(y+12)/44),w=Math.pow(k,1.5);return[x*(1+up*.1*k)-w*(emp+amp*Math.sin(t*vel-y*.085+x*.05)),y+w*(-emp*.16-amp*.35*Math.sin(t*vel*1.1+x*.32))]};
 const dob=(d,f)=>{const q=d.split(' ');let o='';for(let i=0;i<q.length;i++){if(/^[MCLZ]$/.test(q[i]))o+=q[i]+' ';else{const r=f(+q[i],+q[++i]);o+=r[0].toFixed(2)+' '+r[1].toFixed(2)+' '}}return o};
 e.capa.setAttribute('d',dob(V3H_CAPA,W));e.barra.setAttribute('d',dob(V3H_BARRA,W));e.luz.setAttribute('d',dob(V3H_LUZ,W));e.dentro.setAttribute('d',dob('M -7 0 L -12 27 L 12 27 L 7 0 Z',(x,y)=>[W(x,y)[0]*.96+.4,y]));
 const T=(x,y)=>{const k=(x+7)/-13;return[x-k*(1+emp*.35),y+Math.sin(t*(vel+1)+k*3)*k*(1+amp*.6)]};e.pano.setAttribute('d',dob('M -7 -10.5 C -11 -10 -15 -8 -20 -8.5 L -18.5 -5.6 C -14 -4.6 -10 -5.6 -7 -7.6 Z',T));
 [e.p1,e.p2].forEach((f,i)=>{const h=s.passo+i*Math.PI,x=(i?4:-4)*(1-a*.8)+Math.sin(h)*7.5*a,y=32-Math.max(0,Math.cos(h))*4*a;f.setAttribute('d',`M${(x-3.4).toFixed(2)} ${(y-7).toFixed(2)}h5.6l2.6 5.4q.3 2-2 2h-6.2z`)});
 const sobe=resp*.6-Math.abs(Math.sin(s.passo))*1.7*a-pulo;e.corpo.setAttribute('transform',`translate(0 ${sobe.toFixed(2)}) rotate(${(a*4.5+v*3).toFixed(2)} 0 32)`);
 e.cab.setAttribute('transform',`translate(${(a*.8).toFixed(2)} ${(resp*.35-up*.8).toFixed(2)}) rotate(${(Math.sin(t*.7)*1.4*(1-a)-up*5+v*4).toFixed(2)} 0 -12)`);
 e.esp.setAttribute('transform',`translate(${(-up*5).toFixed(2)} ${(-up*9+Math.sin(s.passo)*.8*a).toFixed(2)}) rotate(${(Math.sin(t*1.85-.6)*1.1+Math.sin(s.passo)*4*a-up*9).toFixed(2)} 13 -18)`);const hx=13-up*5,hy=-18-up*9+Math.sin(s.passo)*.8*a;e.braco.setAttribute('d',`M5 -7Q${(hx-1).toFixed(2)} ${(hy+9-up*4).toFixed(2)} ${(hx-.4).toFixed(2)} ${(hy+3).toFixed(2)}`);e.mao.setAttribute('cx',hx.toFixed(2));e.mao.setAttribute('cy',(hy+.4).toFixed(2));e.brilho.setAttribute('opacity',(up*.95).toFixed(2));
 if(t>s.pisca+.13)s.pisca=t+2.2+Math.random()*3;const f=t>s.pisca?.12:1;e.olhos.setAttribute('transform',`translate(0 ${-15*(1-f)}) scale(1 ${f})`);
 e.so.setAttribute('rx',(16-pulo*.7+a).toFixed(2));fs.forEach((c,i)=>{const q=m<0?-1:(m-.25-i*.03)/1.1;if(q<=0||q>=1){c.setAttribute('opacity',0);return}const z=(i*7)%10/9,g2=-Math.PI*(.02+.96*i/9),r=4+q*(14+z*22);c.setAttribute('cx',(10+Math.cos(g2)*r).toFixed(1));c.setAttribute('cy',(-44+Math.sin(g2)*r*(.5+z*.5)+q*q*26).toFixed(1));c.setAttribute('r',((1+z)*(1-q)+.3).toFixed(2));c.setAttribute('opacity',(1-q).toFixed(2))})};
 s.festa=()=>{s.meta=performance.now()/1000};return s}

/* anda até o ponto da trilha, diminui conforme sobe e comemora quando ouve "rb-festa" */
function V3Encapuzado({ frac, aura }) {
  const ref = useRef(null), alvo = useRef(frac); alvo.current = frac;
  useEffect(() => {
    const g = ref.current, H = v3Heroi(g, aura), tr = document.createElementNS("http://www.w3.org/2000/svg", "path");
    tr.setAttribute("d", V3_TRILHA);
    const L = tr.getTotalLength();
    let calmo = false; try { calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { /* segue */ }
    /* ao abrir o app ele chega andando; nas outras vezes parte de onde estava */
    let pos = calmo ? alvo.current : window.__heroPos != null ? window.__heroPos : Math.max(0, alvo.current - 0.03);
    let u = 0, raf = 0, vira = 1, morto = false;
    const quadro = (ms) => {
      if (morto) return; raf = requestAnimationFrame(quadro);
      if (document.hidden || ms - u < 30 || g.closest(".scene-paused")) return;
      const dt = Math.min(0.06, (ms - u) / 1000); u = ms;
      const df = alvo.current - pos;
      if (calmo) pos = alvo.current;
      else if (Math.abs(df) > 0.0006) { pos += Math.sign(df) * Math.min(Math.abs(df), Math.max(0.02, Math.abs(df) * 0.9) * dt); H.modo = "andar"; } else H.modo = "parado";
      window.__heroPos = pos;
      const q = tr.getPointAtLength(L * pos), q2 = tr.getPointAtLength(Math.min(L, L * pos + 3)), dir = (q2.x - q.x) * (df < 0 ? -1 : 1);
      if (H.modo === "andar" && Math.abs(dir) > 0.6) vira = dir < 0 ? -1 : 1;
      const k = 0.36 + 0.64 * Math.max(0, Math.min(1, (q.y - 110) / 400));
      g.setAttribute("transform", `translate(${q.x.toFixed(1)} ${(q.y - 31 * k).toFixed(1)}) scale(${(k * vira).toFixed(3)} ${k.toFixed(3)})`);
      H.quadro(calmo ? 1 : ms / 1000);
    };
    raf = requestAnimationFrame(quadro);
    const festa = () => { if (!calmo) H.festa(); };
    window.addEventListener("rb-festa", festa);
    return () => { morto = true; cancelAnimationFrame(raf); window.removeEventListener("rb-festa", festa); g.innerHTML = ""; };
  }, [aura]);
  return <g ref={ref} />;
}
