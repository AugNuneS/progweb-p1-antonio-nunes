# S6 · Parte A — Achados no painel de clientes

Avaliador(a): Antonio Augusto Ramalho Nunes

| # | Onde | O que observei | Heurística | Gravidade (0–4) | Resolvido em |
|---|------|----------------|------------|-----------------|--------------|
| 1 | Botão de salvar | Está escrito "POST" | 2 (mundo real) | 3 | Conserto 3 |
| 2 | Título da página | "SISBANK :: MÓDULO CAD_CLI v0.3": jargão e versão no lugar do nome da tela | 2 (mundo real) | 2 | Conserto 1 |
| 3 | Campos do formulário | Só há placeholders "nm_cliente", "nr_doc", "ds_email" (nomes de coluna do banco), sem rótulo; o texto some quando se digita | 2 / 6 (reconhecer) | 3 | Conserto 3 |
| 4 | Campo CPF | Nada diz que o CPF deve ter só números; digitar "111.222.333-44" dá erro | 10 (ajuda) | 3 | Conserto 3 |
| 5 | Mensagem de erro | Aparece só "Erro 422" / "Erro 409", minúsculo, no canto de baixo, e some em 2 segundos | 9 (sair do erro) | 4 | Conserto 3 |
| 6 | Salvar | Durante quase 1 s nada acontece: não há "Salvando…" nem botão travado | 1 (status) | 3 | Conserto 3 |
| 7 | Salvar com sucesso | O formulário só esvazia; não aparece nenhuma confirmação do que foi salvo | 1 (status) | 2 | Conserto 3 |
| 8 | Carregar a lista | A tabela fica vazia até chegar a resposta, sem "Carregando…" | 1 (status) | 2 | Conserto 3 |
| 9 | Remover (✕) | Remove na hora, sem pedir confirmação e sem desfazer | 5 (prevenção de erros) | 4 | Conserto 3 |
| 10 | Editar ("alt") | Ao clicar em "alt" os dados vão para o formulário, mas nada indica que a tela está em modo de edição | 6 (reconhecer) | 3 | Conserto 3 |
| 11 | Editar | Não há como cancelar a edição; só apagando os campos à mão | 3 (controle) | 3 | Conserto 3 |
| 12 | Botões da linha | "alt" é um link verde e "✕" é um quadradinho verde: o de apagar não é vermelho, o de salvar é | 4 (consistência) | 2 | Conserto 3 |
| 13 | Campos | Nada impede enviar campo vazio, e-mail inválido ou CPF com letras | 5 (prevenção de erros) | 3 | Conserto 3 |
| 14 | Formulário | Enter dentro de um campo não envia | 7 (eficiência) | 2 | Conserto 3 |
| 15 | Cabeçalho | Barra "store v0.3 \| req: 3 \| env=dev \| build 2026-11" visível ao usuário | 8 (minimalista) | 1 | Conserto 3 |
| 16 | Tabela | Coluna "id" e cabeçalhos "nm", "doc" | 8 / 2 | 2 | Conserto 3 |
| 17 | Tabela | CPF mostrado como "11122233344", sem pontos e traço | 2 (mundo real) | 1 | Conserto 3 |
| 18 | Erro no CPF | O campo CPF fica com borda vermelha: o erro é indicado só pela cor (e mesmo quando o erro não é do CPF) | 9 / Acessibilidade (P) | 2 | Conserto 3 |
| 19 | Página toda | Textos cinza-claros sobre fundo claro, letras de 10 a 13 px (contraste insuficiente em 21 elementos) | Acessibilidade (P) | 3 | Conserto 2 |
| 20 | Página toda | O foco do teclado é invisível | Acessibilidade (O) | 4 | Conserto 2 |
| 21 | Botões POST e ✕ | O Tab nunca chega neles: quem não usa mouse não cadastra nem remove | Acessibilidade (O) | 4 | Conserto 3 |
| 22 | Página | Zoom bloqueado no celular | Acessibilidade (P) | 3 | Conserto 1 |
| 23 | Aba do navegador | Página sem título e sem idioma declarado | Acessibilidade (R/U) | 2 | Conserto 1 |
| 24 | Avisos | Nenhuma região `aria-live`: o leitor de tela não anuncia erro nem sucesso | SPA / 1 | 3 | Conserto 3 |
| 25 | Depois de remover | A linha some e o foco cai no início da página | SPA / Acessibilidade (O) | 2 | Conserto 3 |

## Lighthouse (Acessibilidade, Desktop)

Medido com Lighthouse 13.9.1 (Chrome, modo anônimo, Desktop, só Accessibility).

- Antes dos consertos: 47 (8 reprovações: contraste, `<title>`, `lang`, `alt`, `user-scalable=no`, ordem dos títulos, sem `<main>`, `<td>` sem `<th>`)
- Depois do Passo A6: 93 (sobram contraste e tabela sem cabeçalho)
- Depois do Passo A7: 100 (ainda acusa tabela sem cabeçalho)
- Depois do Passo A8: 100 (nenhuma reprovação)

## Teste do teclado

- Antes: consegui cadastrar um cliente só com o teclado? **Não.** O foco é invisível; o Tab passa pelos três campos e pelos três links "alt" e nunca chega no "POST" nem no "✕"; Enter não envia. Mesmo depois do Passo A7 (nota 100) continuava impossível.
- Depois: **sim.** O foco é visível e passa por Nome, CPF, E-mail, Salvar cliente e Editar/Remover de cada linha. Enter com CPF repetido mostra "Erro: Já existe um cliente com este CPF."; com CPF novo, "Pronto: cliente Davi Melo salvo." e o foco volta para o Nome. Ao remover a Carla, pede confirmação, mostra "Pronto: cliente Carla Dias removido." e o foco vai para "Clientes cadastrados".
