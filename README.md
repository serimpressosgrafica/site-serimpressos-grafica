# Site da Serimpressos Gráfica — primeira versão para revisão

Site estático multipágina (HTML/CSS/JS puro, sem build), pronto para subir ao
GitHub `serimpressosgrafica` e publicar na Netlify (publish = pasta raiz, ver `netlify.toml`).
**Ainda não publicado** — aguardando revisão do usuário.

## Como abrir a prévia local
Na pasta `site/`:
```sh
python3 -m http.server 8000
```
Depois abrir http://localhost:8000 no navegador.

## Páginas
- `index.html` — banner, produtos em cartões (foto + descrição), sacolas de papel,
  avaliações (preparada), FAQ resumido e blog
- `blog.html` + 3 artigos iniciais para empreendedores
- `faq.html` — perguntas frequentes (com dados estruturados FAQPage)
- `privacidade.html` — política de privacidade/LGPD

## Pedidos pelo WhatsApp (sem carrinho, sem preços)
- Cada produto tem botão individual "Pedir pelo WhatsApp" (98) 92002-7341,
  com mensagem citando o produto.
- **Lista de orçamento:** o visitante marca vários produtos (2, 3, 4 ou mais);
  uma barra flutuante mostra quantos foram selecionados, permite ver/remover
  itens e enviar todos de uma vez numa única mensagem de WhatsApp.
  A seleção fica salva no navegador (localStorage).

## Fotos reais usadas (baixadas, sem hotlink)
Do blog serimpressos.blogspot.com:
- Sacola de papel branca (farmácia de manipulação), sacolas de papel preto,
  sacola offset tamanho médio, sacola para garrafa de vinho, cartão de visita, panfleto.
Do Instagram @serimpressosgrafica.com.br:
- Sacola de papel com logomarca de loja; tags e cartão de agradecimento
  (recortes de foto real publicada no perfil).
Avatar flutuante: `assets/img/atendente-serimpressos-grafica.webp`.
Fotos de produto de envelopes e catálogos adicionadas em 2026-12-22
(`envelope-personalizado-empresa-sao-luis-ma.jpg` e
`catalogo-personalizado-empresa-sao-luis-ma.jpg`).

## Pendências antes de publicar
1. **Avaliações reais do Google** (pelo menos 3): não foram acessíveis em fonte
   pública nesta construção; seção está preparada e marcada no código de
   `index.html`. Inserir nome, nota e texto reais do Perfil da Empresa — nunca inventar.
2. **YouTube e LinkedIn:** URLs ainda não confirmadas; ícones no rodapé apontam
   para `#` com comentário de pendência no código. Não inventar URLs.
3. **Medição:** preencher IDs em `assets/js/config.js` (Google Analytics,
   Tag Manager/Google Ads, pixel da Meta) e colar a meta tag de verificação do
   Search Console no `<head>` (comentário marcado). Scripts só carregam após
   consentimento de cookies.
4. **Domínio final:** trocar `SEU-DOMINIO` em `sitemap.xml` e `robots.txt`.
5. **Logotipo:** o arquivo enviado está cortado na direita (400×400); o cabeçalho
   usa o nome em texto. Enviar logotipo completo para usar como imagem.
6. Fotos de panfletos (300×300), envelopes e catálogos (492×356) são pequenas;
   se houver fotos maiores, substituir.

## Atualização de 24/12/2026 — atendente, WhatsApp e origem
- Atendente padrão de corpo inteiro (terninho verde, blusa branca canoa,
  sapato preto) em `assets/img/atendente-serimpressos-grafica-terninho-verde.webp`,
  bem grande no topo da home, logo após o carrossel, inteira e sem corte.
- WhatsApp (98) 92002-7341 bem visível: barra do topo, botão no cabeçalho,
  seção da atendente, cartões de produto, seção de sacolas, avaliações,
  contato no rodapé e avatar flutuante com balão.
- Rastreamento de origem em `assets/js/site.js`: captura
  `utm_source`/`utm_medium`/`utm_campaign` e o site de origem (referrer),
  guarda na sessão e acrescenta à mensagem do WhatsApp, por exemplo
  "(vim pelo Instagram)". Cliques no WhatsApp disparam o evento
  `clique_whatsapp` para dataLayer/gtag e `CliqueWhatsApp` para o pixel da
  Meta somente se os IDs estiverem preenchidos em `assets/js/config.js`
  (nenhum ID inventado).

### Links de divulgação com UTM padronizada
Troque o domínio quando o endereço próprio entrar no ar:
- Instagram (bio): `https://serimpressosgrafica.pages.dev/?utm_source=instagram&utm_medium=bio`
- Instagram (post/story): `https://serimpressosgrafica.pages.dev/?utm_source=instagram&utm_medium=post`
- Facebook: `https://serimpressosgrafica.pages.dev/?utm_source=facebook&utm_medium=post`
- Perfil da Empresa no Google: `https://serimpressosgrafica.pages.dev/?utm_source=google_perfil&utm_medium=perfil`
- LinkedIn: `https://serimpressosgrafica.pages.dev/?utm_source=linkedin&utm_medium=post`
- YouTube: `https://serimpressosgrafica.pages.dev/?utm_source=youtube&utm_medium=descricao`
- Prospecção por direct: `https://serimpressosgrafica.pages.dev/?utm_source=direct_prospeccao&utm_medium=direct`
