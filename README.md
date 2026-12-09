# Finanças

App de finanças de Rodney e Sabrina: contas, empréstimos e cartões de crédito,
com lista compartilhada e código familiar.

## Como usar

Abra o site publicado no Cloudflare Pages (ou abra `index.html` no navegador).

1. **Criar conta** com e-mail e senha — ou **Entrar** se já tiver conta.
2. Ao criar a conta, anote o **código de recuperação** mostrado uma única vez.
   Ele é a única forma de redefinir a senha se você esquecê-la
   (o app não envia e-mail).
3. Dentro do app, a aba **Conectar** mostra o **código familiar** (XXXX-XXXX).
   Quem digitar esse código no próprio aparelho entra nas mesmas finanças.
   Sem o código, cada família fica privada.
4. Abas: Visão geral, Contas, Empréstimos, Cartões, Adicionar, Nós dois, Conectar.
   - Cartões: banco/emissor, final do cartão, parcela atual e total (com
     barra de progresso), dia de fechamento, limite e valor total da compra.
   - Empréstimos: banco, parcela atual/total, valor total e juros.
   - Contas: empresa, categoria, recorrência e código de barras/Pix com botão
     de copiar.

## Limites honestos desta versão

- **Os dados ficam salvos apenas neste navegador (localStorage).**
  Não há sincronização entre aparelhos nesta versão estática e nenhum dado
  é enviado para servidor algum.
- Para ver as mesmas finanças em outro aparelho, use o mesmo navegador/
  aparelho, ou use o código familiar no app completo.
- As senhas são guardadas apenas como hash (SHA-256) no navegador.
  Não coloque senhas reais de outros serviços aqui.
- Este repositório começa **vazio, sem nenhum dado financeiro real**.

## Publicação

Site estático (um único `index.html`, sem build). Publicação no
Cloudflare Pages a partir deste repositório, branch `main`,
sem comando de build e com diretório de saída `/`.

Site publicado: https://financas-2oo.pages.dev
