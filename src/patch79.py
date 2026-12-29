"""v79 (sobre a v78): encapuzado animado na tela Status, com comemoração na meta cumprida."""
import sys,os
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:100],s.count(a)); s=s.replace(a,b)
novo=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'heroi-v79.jsx'),encoding='utf-8').read()
rep('function StatusCena({',novo+'function StatusCena({')
i=s.index('            <g style={{ transform: `translate(${hero[0]}px, ${hero[1] - 30}px)`'); j=s.index('\n',i)
s=s[:i]+'            <V3Encapuzado frac={frac} aura={aura} />'+s[j:]
rep('ocupado.current = false; if (passo.k === "meta")','ocupado.current = false; window.dispatchEvent(new Event("rb-festa")); if (passo.k === "meta")')
open(p,'w',encoding='utf-8').write(s); print('v79 ok')
