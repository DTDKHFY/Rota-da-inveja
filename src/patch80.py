"""v80 (sobre a v79): a semana 1 mostra o Dia 1 da rota como começo, mesmo quando ele cai no meio da semana."""
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:100],s.count(a)); s=s.replace(a,b)
rep('<span>{fmtDM(sel.key)} a {fmtDM(sel.end)}</span>','<span>{fmtDM(sel.ini || sel.key)} a {fmtDM(sel.end)}</span>')
rep('De {fmtDM(c.key)} a {fmtDM(c.end)}','De {fmtDM(c.ini || c.key)} a {fmtDM(c.end)}')
rep('allW.push({ kind: "w", key: k, n, end,','allW.push({ kind: "w", key: k, n, end, ini: k < start ? start : k,')
open(p,'w',encoding='utf-8').write(s); print('v80 ok')
