"""v78 (sobre a v77): a semana da rota vai de sábado em sábado (começa no sábado, fecha na sexta à meia-noite)."""
import sys,re
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:100],s.count(a)); s=s.replace(a,b)
rep('x.setDate(x.getDate() - x.getDay());\n  return dayKey(x);','x.setDate(x.getDate() - ((x.getDay() + 1) % 7)); /* a semana começa no sábado */\n  return dayKey(x);')
rep('DATAS (semana dom–sáb)','DATAS (semana de sábado em sábado)')
rep('/* domingo, segunda e terça */','/* sábado, domingo e segunda */')
rep('a semana que fechou ainda sem revisão, até terça','a semana que fechou ainda sem revisão, até segunda')
rep('    const thisWeek = weekStartKey(now);\n    const thisMonth','''    const thisWeek = weekStartKey(now);
    /* a semana do Dia 1 é a primeira: nada de antes dela é fechado nem cobrado */
    if (s.routeStart) {
      const w0 = weekStartKey(new Date(`${s.routeStart}T12:00:00`));
      if (!s.lastWeek || s.lastWeek < w0) s = { ...s, lastWeek: w0 };
    }
    const thisMonth''')
rep('{WEEKDAYS_PT[i]}','{WEEKDAYS_PT[days[i].getDay()]}')
# Status: tochas de sábado a sexta
rep('const hojeI = now.getDay(), aura','const hojeI = now.getDay(), hojeT = Math.max(0, week.findIndex((w) => w.key === today)), diaDe = (k) => V3_DIAS[parseKey(k).getDay()], aura')
rep('t = CAMP_TORCH[hojeI];','t = CAMP_TORCH[hojeT];')
rep('aria-label={`${V3_DIAS[i]}: ${w.xp} XP`}','aria-label={`${diaDe(w.key)}: ${w.xp} XP`}')
rep('{V3_DIAS[i].slice(0, 3)}</em>','{diaDe(w.key).slice(0, 3)}</em>')
rep('titulo={`${V3_DIAS[folha.i]}, ','titulo={`${diaDe(folha.w.key)}, ')
# textos
rep('kicker="DOMINGO"','kicker="SÁBADO"')
rep('Falha até sábado:','Falha até sexta:'); rep('Meta não cumprida até sábado custa','Meta não cumprida até sexta custa')
s=s.replace('evisão de domingo','evisão da semana')
for a,b in [('vencida no domingo','vencida no sábado'),('fechar a semana no domingo','fechar a semana no sábado'),('abre no domingo','abre no sábado'),('Preencha no domingo','Preencha na sexta'),('até 3 no domingo em que','até 3 no sábado em que'),('você escolhe no domingo','você escolhe no sábado')]: rep(a,b)
# rota longa: a trilha chega ao último mês no cume (antes parava no 11º ponto)
rep('w.key <= addDays(base0, 28));','w.key <= addDays(base0, 21));')
rep('mes: m.short.toLowerCase() }))].slice(0, 11);','mes: m.short.toLowerCase() }))];\n    while (stations.length > 15 && stations[0].key < base0) stations.shift();\n    if (stations.length > 15) stations = [...stations.slice(0, 14), stations[stations.length - 1]];')
open(p,'w',encoding='utf-8').write(s); print('v78 ok')
