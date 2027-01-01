"""v81 (sobre a v80): a semana 1 vai de 01/01/2027 (sexta) até a virada para o sábado 09/01; depois, sempre de sábado em sábado."""
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:100],s.count(a)); s=s.replace(a,b)
rep('function weekStartKey(d) {','''/* só na estreia: a sexta do Dia 1 entra na semana que começa no sábado seguinte (semana 1 com 8 dias) */
const SEMANA1 = { dia: "2027-01-01", sem: "2027-01-02" };
const weekStartKey = (d) => (dayKey(d) === SEMANA1.dia ? SEMANA1.sem : weekCalKey(d));
const weekIni = (k) => (k === SEMANA1.sem ? SEMANA1.dia : k);
function weekCalKey(d) {''')
rep('const start = weekStartKey(parseKey(anchor));','const start = weekCalKey(parseKey(anchor));')
rep('const target = addDays(weekStartKey(now), -28);','const target = addDays(weekCalKey(now), -28);')
rep('const a = addDays(weekStartKey(parseKey(today)), off * 7)','const a = addDays(weekCalKey(parseKey(today)), off * 7)')
# tochas do Status: os 7 dias do calendário
i=s.index('function StatusCena('); j=s.index('const ws = weekStartKey(now);',i); s=s[:j]+'const ws = weekCalKey(now);'+s[j+len('const ws = weekStartKey(now);'):]
# Perfil e resumo da semana contam o Dia 1
rep('const s = state.lastWeekSummary, ws = weekStartKey(new Date());','const s = state.lastWeekSummary, ws = weekIni(weekStartKey(new Date()));')
rep('const diario = Array.from({ length: 7 }, (_, i) => addDays(ws, i))','const diario = Array.from({ length: ws === SEMANA1.dia ? 8 : 7 }, (_, i) => addDays(ws, i))')
rep('const inWeek = (d) => d >= ws && d <= we;','const inWeek = (d) => d >= weekIni(ws) && d <= we;')
rep('        for (let i = 0; i < 7; i++) {\n          const d = addDays(ws, i);\n          if (pageOk(jr[d])) diaryDays++;','        for (let d = weekIni(ws); d <= we; d = addDays(d, 1)) {\n          if (pageOk(jr[d])) diaryDays++;')
# letreiros
rep('ini: k < start ? start : k,','ini: k < start ? start : weekIni(k),')
rep('${fmtDM(weekStartKey(now))} A','${fmtDM(weekIni(weekStartKey(now)))} A')
open(p,'w',encoding='utf-8').write(s); print('v81 ok')
