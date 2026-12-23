# Relatório de Avaliação Heurística — Projeto 1

- Autor(a): Antonio Augusto Ramalho Nunes
- Projeto: Clínica Veterinária — cadastro de tutores e pets (SPA em JavaScript puro + API Express/SQLite)
- O que foi avaliado: frontend local (`frontend/` em http://localhost:5500, com o `backend/` em http://localhost:3000)
- Navegador: Google Chrome 159 (Lighthouse 13.9.1)

## Lighthouse (Acessibilidade, Desktop)

- Antes das correções: 100 / 100 ![Lighthouse antes](docs/s6/lighthouse-antes.png)
- Depois das correções: 100 / 100 ![Lighthouse depois](docs/s6/lighthouse-depois.png)

A tela já tinha `lang`, `<title>`, rótulos ligados aos campos, `<th>` nas tabelas e contraste do Bootstrap, por isso a nota de partida foi 100. Os problemas abaixo foram encontrados no teste manual (teclado, itens de SPA e heurísticas), que o Lighthouse não cobre.

## Teste do teclado

- Consegui cadastrar um item só com o teclado? Sim. Tab chega em todos os campos e botões, Enter envia o formulário e o foco é visível (contorno do Bootstrap).
- O foco é visível? Sim.
- Depois de remover um item, o foco foi para: o início da página (`<body>`), antes da correção; depois da correção, vai para o título da seção ("Tutores" ou "Pets").

## Problema 1
- Onde: tabelas de tutores e de pets, botão "Remover"
- O que observei: removendo um pet só com o teclado (Tab até "Remover" e Enter), a linha some e o foco volta para o início da página; para remover outro é preciso apertar Tab de novo desde o cabeçalho.
- Heurística violada: WCAG — Operável (O); item de SPA "foco depois da ação"
- Gravidade: 3
- Correção proposta: colocar `tabindex="-1"` nos títulos das seções e chamar `.focus()` no título depois de recarregar a lista.
- Evidência: ![Foco no body depois de remover](docs/s6/p1.png) — depois da correção: ![Foco no título Pets](docs/s6/p1-depois.png)

## Problema 2
- Onde: região de avisos no topo da página (`#aviso`)
- O que observei: a região de avisos começa escondida (`display: none`) e é escondida de novo antes de cada mensagem; enquanto salva, o "Salvando…" aparece só no texto do botão. Com o leitor de tela, o resultado do cadastro pode não ser anunciado.
- Heurística violada: 1 (visibilidade do status do sistema); WCAG — Robusto (R); item de SPA "anúncio (`aria-live`)"
- Gravidade: 3
- Correção proposta: manter a região `role="status"` sempre presente na página, só vazia (sem `d-none`), e escrever nela também o "Salvando…".
- Evidência: ![Região de avisos com display none](docs/s6/p2.png)

## Problema 3
- Onde: formulário de pets
- O que observei: ao clicar em "Cadastrar pet" sem escolher o tutor, a mensagem "Selecione o tutor." aparece no topo da página, fora da área visível; quem está no formulário de pets tem a impressão de que nada aconteceu.
- Heurística violada: 9 (reconhecer, diagnosticar e sair do erro) — a mensagem não fica perto do problema
- Gravidade: 3
- Correção proposta: mostrar o erro junto do formulário que o gerou (ou levar o foco até a mensagem) e marcar o campo com `aria-invalid` e uma dica abaixo dele.
- Evidência: ![Erro fora da tela](docs/s6/p3.png)

## Problema 4
- Onde: confirmação de remoção (tutor e pet)
- O que observei: a pergunta é "Remover o pet #12?": aparece o número interno, não o nome; é preciso procurar na tabela qual é o #12 para ter certeza.
- Heurística violada: 6 (reconhecer em vez de lembrar)
- Gravidade: 2
- Correção proposta: usar o nome na confirmação: "Remover o pet Rex? Esta ação não pode ser desfeita."
- Evidência: ![Texto da confirmação](docs/s6/p4.png)

## Problema 5
- Onde: botões "Editar" e "Remover" das tabelas
- O que observei: todos os botões têm só o texto "Editar" ou "Remover"; o leitor de tela anuncia "Editar, Remover, Editar, Remover…" sem dizer de qual tutor ou pet.
- Heurística violada: WCAG — Perceptível/Operável (nome acessível do botão)
- Gravidade: 2
- Correção proposta: `aria-label="Remover Mariana Souza"` (e o mesmo para Editar) ao montar cada linha.
- Evidência: ![Nomes acessíveis repetidos](docs/s6/p5.png)

## Problema 6
- Onde: botão "Remover"
- O que observei: ao remover não aparece "Removendo…" e o botão continua ativo; clicando duas vezes seguidas (e confirmando), o pet é removido e logo depois aparece o erro "Pet não encontrado".
- Heurística violada: 1 (visibilidade do status) e 5 (prevenção de erros); item de SPA "estado de carregamento"
- Gravidade: 2
- Correção proposta: desabilitar o botão e avisar "Removendo…" na região de status enquanto a requisição não volta.
- Evidência: ![Erro após clique duplo](docs/s6/p6.png)

## Problema 7
- Onde: cabeçalho, tabelas, seletor de tutor e rodapé
- O que observei: coluna "#" com o id do banco nas duas tabelas, tutores listados como "Mariana Souza (#1)" no seletor, subtítulo "SPA em Vanilla JS" e rodapé "Semana 4"; o telefone aparece sem formatação ("83988880001").
- Heurística violada: 8 (design estético e minimalista); 2 (mundo real) no telefone
- Gravidade: 1
- Correção proposta: tirar ids e textos de desenvolvimento da tela; formatar o telefone como "(83) 98888-0001".
- Evidência: ![Tela com ids e informações de desenvolvimento](docs/s6/p7.png)

## Problema 8
- Onde: listas de tutores e de pets com o backend desligado
- O que observei: a mensagem é "Não consegui falar com a API. Ela está rodando?" — um atendente da clínica não sabe o que é "API" nem o que fazer.
- Heurística violada: 2 (correspondência com o mundo real) e 9
- Gravidade: 2
- Correção proposta: "Não foi possível carregar os tutores agora. Verifique a conexão e clique em Tentar de novo." (o botão "Tentar de novo" já existe).
- Evidência: ![Erro com backend desligado](docs/s6/p8.png)

## Correções feitas

| Problema | O que mudei | Commit |
|----------|-------------|--------|
| 1 | `tabindex="-1"` nos títulos "Tutores" e "Pets" e `.focus()` no título depois de remover | 77f77b2 |
| 2 | Região `#aviso` (`role="status"`, `aria-live="polite"`) sempre presente, sem `d-none`; "Salvando tutor…/pet…" escrito nela | d9ac884 |

## Resumo

- Total de problemas: 8
- De gravidade 3 ou 4: 3 (problemas 1, 2 e 3)
- De acessibilidade: 3 (problemas 1, 2 e 5) · Específicos de SPA: 3 (problemas 1, 2 e 6)
- Os 3 que vou resolver no Projeto 2 (protótipo da próxima semana):
  1. Problema 3: o erro longe do formulário faz o usuário achar que a tela travou; é o de maior gravidade que ainda falta corrigir.
  2. Problema 6: remover sem aviso e sem travar o botão gera erro falso e insegurança sobre o que foi apagado.
  3. Problema 5: sem o nome nos botões, quem usa leitor de tela não sabe qual registro vai editar ou remover.
