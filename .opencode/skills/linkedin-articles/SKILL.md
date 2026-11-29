---
name: linkedin-articles
description: Publish, edit and maintain the native long-form LinkedIn articles in docs/linkedin/articles (capa, crédito/legenda, imagens inline, links, status and URL). Use when asked to "publique o artigo", "edite o artigo", "corrija a capa", "crédito e legenda", "atualize o artigo do LinkedIn" or when an article's public URL/status must be recorded.
compatibility: opencode
---

# LinkedIn Articles

Artigos nativos (long-form) são diferentes de posts de feed: não entram na fila
do `publish.cjs`, não têm API de criação/edição e são publicados pelo editor web
do LinkedIn. A publicação é um efeito externo: só execute com instrução
explícita do mantenedor.

## Onde ficam

```
docs/linkedin/articles/<NN>-<slug>/
├── publicacao.md          ← status, URLs, metadados, capa, checklist
├── artigo-pt.md           ← fonte canônica
├── artigo-pt-linkedin.html ← corpo LinkedIn-safe
├── artigo-pt-web.html     ← prévia rica
├── assets/capa.png         ← capa 1200x644
└── assets/*.png           ← imagens inline
```

`docs/linkedin/` é **gitignored**; não commitar. O status em `publicacao.md` é a
fonte da verdade local.

## Antes de editar/publicar

1. Leia `publicacao.md` e `README.md` do artigo.
2. Identifique o estado: rascunho/publicado, URL do editor e URL pública.
3. Confira título/dek, capa, imagens inline e os três links do CTA.
4. Se for publicar, reconfira os números/claims no dia.
5. Rode `npm run linkedin:audit` (skill `linkedin-audit`) para checar capa,
   status e links.

## Publicar/editar no LinkedIn

Use o browser conectado ao Chrome real do mantenedor (`browse`) ou o browser
in-app; prefira a sessão real, que tem o login. Se aparecer login, 2FA ou
captcha, use `handoff` e aguarde — nunca resolva captcha sozinho.

1. Abra a URL do editor em `publicacao.md` (ou a lista de artigos do perfil).
2. Para artigo novo: crie o artigo, preencha título/dek e cole o corpo de
   `artigo-pt-linkedin.html`; envie a capa e as imagens inline.
3. **Capa:** envie `assets/capa.png` (1200x644). No campo **"Adicionar crédito
   e legenda"** (máx. 150 caracteres), use:
   `Crédito: Gil Cleber Barboza · Legenda: <descrição factual da imagem>.`
   Esse campo também vira o **alt text** da capa.
4. **Imagens inline:** envie com o alt text da tabela de `publicacao.md`; a
   legenda é opcional, mas deve ser factual.
5. Confira os três links do CTA (site, GitHub, Marketplace) e as hashtags.
6. Publique/atualize. Se o LinkedIn oferecer criar um post de feed, ele é
   opcional: não escreva texto extra sem pedido.
7. Aguarde a URL pública e verifique a página (título, capa, imagens, links,
   ausência de "Rascunho").
8. Registre em `publicacao.md`: status, data, URL pública, URL do editor e
   crédito/legenda da capa. Atualize a tabela de artigos em
   `docs/linkedin/README.md`.

## Regras

- **Nunca** publique ou edite um artigo sem instrução explícita.
- Não invente crédito/legenda; derive do conteúdo real da imagem.
- O campo de crédito/legenda tem **150 caracteres**; conte antes de salvar.
- Não altere o corpo do artigo sem pedido; edições de capa são cirúrgicas.
- A capa não deve ser colada no corpo: use como header image.
- Artigos são PT-BR; variante EN só se pedida.
- Depois de qualquer edição, verifique a página pública.
- `publicacao.md` e `README.md` do artigo devem refletir o estado real.

## Checklist

- [ ] status, data, URL pública e URL do editor em `publicacao.md`
- [ ] capa 1200x644 com crédito/legenda ≤150 caracteres
- [ ] imagens inline enviadas com alt text
- [ ] três links do CTA e hashtags presentes
- [ ] página pública verificada
- [ ] tabela de artigos em `docs/linkedin/README.md` atualizada
- [ ] `npm run linkedin:audit` verde (ou só avisos conhecidos)
