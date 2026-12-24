# Blog Uteshi — regras editoriais e de publicação

Blog estático em `/blog/`, sem WordPress, publicado pelo repositório do site
(Netlify). Objetivo: crescer na busca do Google com conteúdo útil de verdade,
sem risco de spam/banimento.

## Regra nº 1: só publica com o ok do Gabriel

- Todo dia um rascunho novo é preparado (tema, título com palavra-gancho,
  texto, imagem original otimizada, tags, links internos).
- O rascunho é apresentado ao Gabriel (rotina diária entre 9h e 9h30).
- **Publicação somente após o ok explícito dele.** Sem ok, nada vai ao ar,
  nem que o post esteja pronto. Se ele pedir ajuste, ajusta e mostra de novo.
- Data do post é sempre a data real da publicação. Nada de backdating.

## Voz: humano escrevendo

- Português brasileiro natural, primeira pessoa do Gabriel quando fizer
  sentido, experiência e opinião concretas de quem opera loja/marketplace.
- Frases de tamanhos variados, contrações, linguagem de operação real.
- Proibido clichê de IA: "no cenário atual", "vale ressaltar",
  "em resumo", "é importante destacar", "em conclusão", lista simétrica
  demais, travessão em excesso, introdução genérica, conclusão repetindo
  o título, promessa vaga.
- Começar direto na dor ou numa cena real. Terminar com próximo passo útil,
  não com resumo do que já foi dito.

## Rico para ranquear (sem encher linguiça)

- Responder a intenção de busca por completo: o leitor sai sabendo fazer.
- Cobrir variações semânticas e dúvidas reais nos H2/H3, de forma natural.
- Todo post precisa de pelo menos dois destes: exemplo prático, conta com
  número, erro comum, passo a passo, checklist, template/prompt copiável.
- Experiência própria entra sempre que existir (sem expor dado confidencial
  de cliente e sem inventar número).
- Links internos para posts relacionados e para a consultoria, com texto
  âncora descritivo. Fonte oficial linkada quando afirmar regra de
  plataforma (conferir a URL, nunca inventar).
- Nada de repetir palavra-chave para "forçar" ranking. Se a frase soa
  estranha lida em voz alta, reescreve.

## Anti-spam do Google (não negociável)

- Nada de conteúdo em massa genérico: post diário só entra se tiver valor
  original. Dia sem tema bom é dia de melhorar post antigo, não de encher.
- Nada de copiar, traduzir ou reescrever conteúdo alheio com sinônimo.
- Nada de página criada só para uma variação de busca (doorway).
- Nada de título clickbait que o texto não entrega.
- Nada de comprar link, troca de link em massa ou comentário spam.
- Publicidade/afiliado, se existir um dia, sempre identificado no post.
- IA apoia pesquisa, organização e rascunho; revisão editorial e aprovação
  final são do Gabriel (transparência na página de política editorial).
- Referências: políticas de spam e orientação de conteúdo com IA do
  Google Search Central (links na política editorial do blog).

## Título com palavra-gancho

Fórmula: **palavra-chave principal no início + gancho de intenção/benefício**.

- Ganchos que funcionam: "como", "passo a passo", "checklist",
  "prompt pronto", "para pequenos negócios", "sem baixar o preço",
  "sem vender no prejuízo", "guia prático", número quando há lista real.
- Título legível para humano primeiro; title tag enxuto (cabe na busca);
  slug curto com a palavra-chave; meta description única com gancho;
  subtítulo reforçando a promessa e as tags logo abaixo dele.
- Ano no título só se o conteúdo for revisado naquele ano.

## Tags generosas (mas honestas)

- 8 a 12 tags por post, visíveis em chips logo abaixo do subtítulo,
  também em schema.org `keywords` e na busca/filtro da listagem.
- Generoso no número, rigoroso na relevância: só tag que o post cobre
  de verdade. Tag errada atrai clique errado e derruba confiança.
- Sem página de tag fina indexável: chip leva à busca/filtro do blog.

## Imagem em todo post

- Imagem de verdade (editorial/fotorealista), original, sem texto, sem
  logo, sem marca d'água. Nada de só elemento CSS como capa.
- Otimizar antes de publicar: WebP 1200x675, 800x450 e 480x270,
  qualidade ~78, maior versão abaixo de ~120 KB.
- Alt text descritivo com palavra-chave natural, legenda curta,
  width/height, srcset/sizes, lazy loading (exceto a imagem principal
  do post/destaque, com fetchpriority=high e preload).

## Orçamento de performance (Core Web Vitals)

- Sem framework, sem Tailwind CDN, sem GSAP no blog: um CSS próprio
  enxuto e JS mínimo com defer.
- Fontes Google só nos pesos usados, display=swap e preconnect.
- HTML semântico, aspect-ratio nas imagens (CLS perto de zero),
  imagem principal priorizada (LCP), interação leve (INP).
- Cache: HTML revalida, assets com cache longo (netlify.toml).
- Meta de página: HTML+CSS+JS+imagem principal abaixo de ~350 KB.

## Checklist de publicação diária

1. Tema ligado a um pilar do blog (negócios, IA, prompts, e-commerce,
   tecnologia) e a uma dúvida real de quem vende.
2. Título com palavra-gancho, slug curto, meta description única.
3. Texto na voz do Gabriel, com exemplo/checklist/template e erro comum.
4. Imagem original gerada e otimizada, alt + legenda.
5. 8-12 tags relevantes abaixo do subtítulo.
6. Links internos (2-3 posts relacionados + consultoria) e fonte oficial
   quando afirmar regra de plataforma.
7. Revisão: fato, conta, promessa, ortografia, leitura em voz alta.
8. **Ok explícito do Gabriel.** Sem ok, não publica.
9. Publicar, conferir a página no ar no celular e no desktop.
10. Search Console: conferir indexação, impressões e consultas; ajustar
    título/meta de post que recebe impressão e não clica; atualizar post
    antigo que começou a ranquear em vez de criar um gêmeo dele.

## Nunca perder um post (trava anti-erro)

- **Nunca editar o HTML gerado na mão.** A fonte da verdade é o corpo em
  `tools/content/` + o item em `POSTS` no gerador. HTML de `blog/` é
  saída, não fonte.
- `tools/posts-manifest.json` é o registro append-only de todos os posts.
  Se um slug registrado sumir de `POSTS` por erro de edição, o gerador
  **aborta sem escrever nada**. Remover post de verdade só com ok
  explícito do Gabriel e edição consciente do manifesto.
- Antes de regenerar, o gerador salva backup do estado anterior em
  `tools/backups/` (mantém os 7 últimos).
- Antes de publicar, conferir: contagem de posts antes/depois (só pode
  crescer ou ficar igual), QA sem erros e diff do commit sem deleção
  inesperada de pasta de post. Deleção no diff = parar e investigar.
- Se algo sair errado mesmo assim, o histórico do GitHub permite voltar
  o commit anterior em minutos. Post publicado não se perde.

## Como adicionar um post novo

1. Corpo do post em `tools/content/<nome>.html` (só o HTML do artigo).
2. Imagem otimizada em `blog/assets/img/<nome>-{480,800,1200}.webp`.
3. Novo item em `POSTS` no `tools/build_blog.py` (data real do dia).
4. Rodar `python3 tools/build_blog.py` e conferir o QA.
5. A pasta `tools/` não vai para o repositório do site; só o HTML final,
   assets, sitemap, robots, feed e netlify.toml.
