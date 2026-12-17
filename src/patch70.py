#!/usr/bin/env python3
"""v70: Status no molde do Caixa — 4 blocos que abrem o detalhe, próxima ação, 4 atalhos e o botão do diário. Sem rolagem."""
import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
NEW = open(sys.argv[2], encoding='utf-8').read()

def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:100], s.count(a))
    s = s.replace(a, b)

# 1. o cartão da árvore pode aparecer sem o título de seção (dentro do detalhe)
rep('function TreeCard({ state, onOpen }) {', '''function TreeBare({ children }) { return <div>{children}</div>; }
function TreeSection({ children }) { return <Section title="Árvore do Renascimento">{children}</Section>; }
function TreeCard({ state, onOpen, bare }) {''')
rep('''  return (
    <Section title="Árvore do Renascimento">
      {grew && (''', '''  const Wrap = bare ? TreeBare : TreeSection;
  return (
    <Wrap>
      {grew && (''')
i = s.index('function TreeCard({ state, onOpen, bare }) {')
j = s.index('\nfunction ', i + 10)
seg = s[i:j]
k = seg.rindex('</Section>')
seg = seg[:k] + '</Wrap>' + seg[k + len('</Section>'):]
s = s[:i] + seg + s[j:]

# 2. componente novo, antes da cena do acampamento
rep('function CampScene({', NEW + 'function CampScene({')

# 3. App: a faixa grande da revisão sai (a revisão vira a próxima ação e o atalho dourado)
i = s.index('      {tab === "dash" && reviewPending(state) && (')
j = s.index('      {reviewOpen && reviewPending(state) && (')
s = s[:i] + s[j:]

# 4. App: a aba Status vira a tela no molde do Caixa
i = s.index('      {/* ===== acampamento da rota — SÓ na aba Status ===== */}')
j = s.index('      {/* ===== conteúdo ===== */}')
s = s[:i] + '''      {/* ===== tela inicial no molde do Caixa — SÓ na aba Status ===== */}
      {tab === "dash" && (
        <StatusHome state={state} rank={rank} lvl={lvl} into={into} need={need} title={title} daysLeft={daysLeft} nfDays={nfDays}
          review={reviewPending(state)} onReview={() => setReviewOpen(true)}
          onDiary={() => setBookOpen(true)} onGoals={() => setTab("goals")} onShop={() => setTab("shop")}
          onOpenTree={() => { setTab("profile"); setTimeout(() => { const el = document.getElementById("arvore"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 350); }}
          onStartNoFap={startNoFap} onRelapse={relapse} />
      )}

''' + s[j:]

# 5. o bloco antigo de baixo (árvore, NoFap, revisões, registro) sai da aba Status
i = s.index('        {tab === "dash" && (\n          <>\n            <TreeCard state={state}')
end = s.index('\n        )}\n', s.index('<Section title="Registro">', i)) + len('\n        )}\n')
s = s[:i] + s[end:]

open(p, 'w', encoding='utf-8').write(s)
print('ok', len(s))
