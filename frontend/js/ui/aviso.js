const caixa = document.querySelector('#aviso');

function mostrar(tipo, texto) {
  caixa.className = `alert alert-${tipo}`;
  caixa.textContent = texto;
}

export const aviso = {
  info: (texto) => mostrar('info', texto),
  sucesso: (texto) => mostrar('success', texto),
  erro: (texto) => mostrar('danger', texto),
  // Esvazia sem esconder com d-none: escondida, a região sai da árvore de
  // acessibilidade e o leitor de tela pode não anunciar o próximo aviso.
  limpar() {
    caixa.className = '';
    caixa.textContent = '';
  },
};
