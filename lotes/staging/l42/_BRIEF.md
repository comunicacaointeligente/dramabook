# Lote 42 do DRAMABOOK — brief comum a todos os agentes

Objetivo: fichas NOVAS de doramas para o acervo (catálogo pessoal em português do Brasil). Cada agente cuida de uma FATIA e entrega ~30 títulos.

## Regras inegociáveis
1. NÃO repetir nada de `_JA-NO-ACERVO.txt` (compare título inglês, título BR e original; atenção a nomes alternativos: "The Divorced Empress" = "The Remarried Empress").
2. Só entra título com streaming OFICIAL no Brasil HOJE na plataforma da sua fatia (Netflix BR, Viki BR, Disney+ BR). Prova: página pública Netflix `netflix.com/br/title/<id>`, página do Viki (e não bloqueada no Brasil), JustWatch BR (`justwatch.com/br/serie/...`). Na dúvida, NÃO inclui.
3. LINHA EDITORIAL (rígida, decisão da dona em 21/10/2026): NADA LGBT (nem premissa, nem subtrama relevante: personagem gay/lésbica/bi/trans importante, BL/GL, "finge ser gay") e NADA de teor sexual forte. NADA de drama tailandês. Confira OBRIGATORIAMENTE as tags de conteúdo do MyDramaList (o site bloqueia curl/WebFetch: abra a página do título pelo navegador embutido `mcp__Claude_Browser__*`, em aba PRÓPRIA criada com tabs_create e fechada no fim, e leia a seção Tags): se houver LGBTQ+, Gay/Lesbian/Bisexual/Transgender Lead ou Supporting Character, Boys' Love, Girls' Love, Pretends to Be Gay, ou Sexual Content / Nudity / Prostitution entre as tags principais, NÃO inclui. Na dúvida, NÃO inclui.
4. NUNCA inventar `poster`: tem que ser o caminho real do TMDb (ex.: `/cFBlFzOwh4C8wpuR4sYBIitvNiw.jpg`), lido da página `https://www.themoviedb.org/tv/<id>` (meta og:image ou img do pôster) ou da API pública se você conseguir. Sem pôster verificado = não inclui. Não reutilizar pôster de `_POSTERS-USADOS.txt`.
5. `titulo_br` só com nome oficial brasileiro comprovado (Netflix BR/Disney+ BR/Viki BR). Senão, repita o título em inglês.
6. `dublado: true` SOMENTE com prova (Netflix BR "Áudio: Português", Dublapédia, JustWatch BR com áudio pt). Senão `false`.
7. Texto em português do Brasil correto, com acentos, sem travessão (—), use "para" e não "pra". Sinopse 2-4 frases, sem spoiler do final. `porque_assistir` 2-3 frases concretas (elenco, prêmio, nota, o que tem de especial). Curiosidades só verificáveis (2-4).
8. Categorias: escolha entre Romance, Comédia, Emocionantes, Ação, Médicos, Advogados, Históricos, Fantasia, Sobrenatural, Investigação, Psicologia. Tropos em português ou nos nomes já usados (Slow Burn, Healing, CEO, Casamento por contrato, Namoro de mentira, Rivais que se apaixonam, Second Chance...).
9. Notas: `avaliacao.mdl` e `avaliacao.imdb` reais (MyDramaList/IMDb) ou null; `avaliacao.chatgpt` = sua nota editorial 0-10 coerente com a recepção. `sensacoes` e `flags` 0-10 coerentes com o tipo de dorama (rom-com não tem red flag 5 por padrão).
10. `conteudo.nivel` ∈ leve | violencia | sensivel | intenso, com `aviso` de uma frase real (nunca "Ver TMDB").

## Formato de saída (2 arquivos na sua pasta)
`lotes/staging/l42/<fatia>.json` = ARRAY de fichas, exatamente como este modelo (copie a estrutura):
```json
{"titulo":"Shine on Me","titulo_br":"Shine on Me","ano":2025,"sinopse":"...","porque_assistir":"...","categorias":["Romance","Emocionantes"],"tropos":["Healing","Slow Burn"],"temas":["Recomeço"],"profissoes":["Executivo"],"avaliacao":{"chatgpt":7.9,"mdl":8.5,"imdb":7.6},"sensacoes":{"romance":8,"quimica":8,"emocao":7,"humor":5,"beijos":6},"flags":{"green":8,"red":3},"final":"Feliz","triangulo_amoroso":true,"conteudo":{"nivel":"leve","aviso":"..."},"perfil":{"iniciante":true,"dorameiro_veterano":false},"dublado":false,"curiosidades":["..."],"recomendacoes":["You Are My Glory"],"adaptacao":"Romance web X, de Y","premios":[],"_tmdb_id":259140}
```
`final` ∈ Feliz | Agridoce | Triste | Aberto. `recomendacoes` = títulos em inglês (de preferência que já estejam no acervo).

`lotes/staging/l42/<fatia>.meta.json` = OBJETO chaveado pelo título em inglês EXATAMENTE igual ao `titulo` da ficha:
```json
{"Shine on Me":{"titulo_original":"骄阳似我","titulo_br":"Shine on Me","pais":"China","ano":2025,"episodios":36,"temporadas":1,"duracao":"44 min","elenco":["Song Weilong","Zhao Jinmai"],"diretor":"Chen Zhoufei","roteirista":"Gu Man","plataformas":["Netflix"],"status":"Finalizado","classificacao":null,"poster":"/cFBlFzOwh4C8wpuR4sYBIitvNiw.jpg","banner":"/kiEtIq7Up7vpbAYvPTJPKHiJE1t.jpg","trailer":null,"_prova_streaming":"https://www.netflix.com/br/title/81xxxxx"}}
```
`pais` ∈ Coreia do Sul | China | Japão | Taiwan | Tailândia. `plataformas` = streamings BR confirmados (pode ter mais de um) + opcionalmente o canal original (tvN, SBS, JTBC...). `status` ∈ Finalizado | Em exibição | Em produção. `trailer` = URL YouTube real ou null. `banner` = backdrop TMDb real ou "".

Grave os arquivos JSON válidos (teste com `python3 -c "import json;json.load(open(...))"`). Salve progressivamente (a cada ~10 títulos) para não perder trabalho. No fim, responda só com: quantos títulos, quantos descartados e por quê (1 linha cada motivo).

## Acréscimos do lote 42 (16/12/2026)
- Plataformas válidas: Netflix BR, Viki BR, Prime Video BR, Disney+ BR (prova de Viki BR: `https://api.viki.io/v4/series/<id>.json?app=100000a` consultada daqui, ou a página do Viki sem bloqueio).
- Série ainda em exibição: `status:"Em exibição"` e `final:"Aberto"`; `episodios` = total anunciado.
- `classificacao` só se for faixa brasileira (L/10/12/14/16/18 → número); classificação coreana 15/19 vira null.
- Título que só vai estrear (ainda sem episódio no ar) NÃO entra.
- O MyDramaList abre no navegador embutido; se o navegador estiver ocupado/recusar, use busca web sobre as tags do título, e na dúvida NÃO inclui.
- Responda no fim só com: total, descartados por motivo, e a lista dos títulos aceitos (1 linha cada: título | plataforma | ano).
