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

## Sincronização pelo código familiar

- As finanças de cada família são sincronizadas pela nuvem: um Worker
  Cloudflare (`financas-sync`) guarda um documento por código familiar
  no KV `financas-families`. Quem digitar o mesmo código familiar em
  outro aparelho baixa os mesmos itens ao entrar, ao trocar de aba e
  a cada 30 segundos; ao adicionar, pagar ou excluir um item, o aparelho
  envia a lista atualizada para a nuvem.
- O navegador também guarda uma cópia local (localStorage) para abrir
  mesmo sem internet; quando há conexão, a cópia da nuvem é a referência.
- **Quem souber o código familiar vê os dados daquela família** — o
  código é a chave de acesso, por desenho. Não compartilhe o código
  com quem não deve ver as finanças.
- O login por e-mail continua sendo só local (neste navegador): a senha
  é guardada apenas como hash (SHA-256) no navegador. Não coloque
  senhas reais de outros serviços aqui.
- Este repositório começa **vazio, sem nenhum dado financeiro real**.

Backend (arquivos neste repositório):
- `worker.js` — código do Worker de sincronização (endpoints
  `GET/PUT/DELETE /api/family/XXXX-XXXX` e `GET /api/health`).

## Publicação

Site estático (um único `index.html`, sem build). Publicação no
Cloudflare Pages a partir deste repositório, branch `main`,
sem comando de build e com diretório de saída `/`.

Site publicado: https://financas-2oo.pages.dev
