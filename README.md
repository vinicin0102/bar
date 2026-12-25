# Bar em Casa · página de vendas e área de membros

Página estática (HTML + imagens) do guia **Bar em Casa · 150 drinks do básico ao alto padrão**.

- `index.html`: a página de vendas (estilo e script no próprio arquivo).
- `membros/`: a área de membros (app que o cliente salva na tela do celular): boas-vindas, receitas com Imprimir e Abrir no celular, aulas com certificado, e contato.
  - `membros/aulas.js`: as aulas do curso. Cole em cada aula o link do vídeo (YouTube não listado, Vimeo ou o embed do Panda Video).
  - `membros/receitas.js`: as 150 receitas. As 16 primeiras têm foto; as outras aparecem com um desenho do copo feito a partir das doses. Para pôr foto numa receita, salve em `img/drinks/<id>.webp` e o card em `img/cards/<id>.webp` e inclua o id em `BAR.FOTOS`.
- `img/`: mockup, cards das receitas, fotos dos drinks e fotos dos impressos.

Oferta: Bar em Casa (150 drinks) por R$ 17,90 e Formação Completa (receitas + curso com 50+ videoaulas, certificado, contato e 4 bônus) por R$ 27,90.

Antes de publicar, preencha:
- no fim do `index.html`: `CHECKOUT.basico` e `CHECKOUT.completo` com os links de pagamento;
- no topo do `index.html`: `PIXEL_ID` com o ID do Meta Pixel, se for usar;
- em `membros/index.html`: `CONTATO.whatsapp` (só números, com 55 e DDD) e `CONTATO.email`.

O link da área de membros que vai no e-mail de acesso é `<seu-site>/membros/`.

## Painel de visitas (`/painel/`)

Mostra ao vivo em que parte da página cada pessoa está, até onde chegaram, onde saíram e quem foi para o pagamento.

- `rastreio/secoes.js`: as partes da página, na ordem. Ajuste aqui se mudar as seções do `index.html`.
- `rastreio/rastreio.js`: o que a página de vendas envia (sem dado pessoal). Para não contar as suas visitas, abra a página uma vez com `?equipe=1`.
- `api/rastro.js` grava e `api/painel.js` lê. As tabelas `bar_visitas` e `bar_eventos` são criadas sozinhas e guardam 90 dias.

Na Vercel, o projeto precisa de: um banco Postgres (Supabase) ligado em Storage, que cria `POSTGRES_URL`, e a variável `PAINEL_SENHA` com a senha do painel. Depois de configurar, faça um Redeploy.
