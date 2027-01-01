/* v83: cada acampamento é um mês, cada passo é uma semana; a trilha sobe em ziguezague até o cume */
function v3Trilha(months, stops) {
  const n = months.length, f = (a, b, t) => a + (b - a) * t;
  const eixo = (y) => (y > 420 ? 320 : f(214, 320, Math.max(0, (y - 262) / 158)));
  const camps = months.map((m, i) => {
    const t = n === 1 ? 0.5 : i / (n - 1), y = f(544, 268, t), lado = i % 2 ? -1 : 1;
    return { ...m, x: eixo(y) + lado * f(19, 15, t), y, lado };
  });
  const passos = []; let de = { x: 296, y: 584 };
  camps.forEach((c, i) => {
    const ws = stops.filter((w) => w.mk === c.key), dx = c.x - de.x, dy = c.y - de.y, L = Math.hypot(dx, dy) || 1;
    /* folga para o passo não ficar embaixo da barraca */
    const a = (i ? 13 : 20) / L, b = 1 - 13 / L, ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    ws.forEach((w, j) => {
      const t = f(a, b, ws.length === 1 ? 0.5 : j / (ws.length - 1)), s = (j % 2 ? 1 : -1) * 1.7;
      passos.push({ w, x: de.x + dx * t - (dy / L) * s, y: de.y + dy * t + (dx / L) * s, ang });
    });
    de = c;
  });
  return { camps, passos };
}
