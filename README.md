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

## Pendências antes de publicar
1. **Avaliações reais do Google** (pelo menos 3): não foram acessíveis em fonte
   pública nesta construção; seção está preparada e marcada no código de
   `index.html`. Inserir nome, nota e texto reais do Perfil da Empresa — nunca inventar.
2. **Foto real de envelopes e de catálogos:** não encontrada no blog nem no
   Instagram; cartões mostram "Foto real em breve". Enviar fotos para substituir.
3. **YouTube e LinkedIn:** URLs ainda não confirmadas; ícones no rodapé apontam
   para `#` com comentário de pendência no código. Não inventar URLs.
4. **Medição:** preencher IDs em `assets/js/config.js` (Google Analytics,
   Tag Manager/Google Ads, pixel da Meta) e colar a meta tag de verificação do
   Search Console no `<head>` (comentário marcado). Scripts só carregam após
   consentimento de cookies.
5. **Domínio final:** trocar `SEU-DOMINIO` em `sitemap.xml` e `robots.txt`.
6. **Logotipo:** o arquivo enviado está cortado na direita (400×400); o cabeçalho
   usa o nome em texto. Enviar logotipo completo para usar como imagem.
7. Foto de panfletos é pequena (300×300); se houver foto maior, substituir.
