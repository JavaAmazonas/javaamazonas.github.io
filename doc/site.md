# Mapa do site e como atualizar o conteúdo

## Home (`src/app/page/landing-page-inicio`)

Seções, de cima para baixo:

1. **Hero** "Comunidade Java Amazonas": ação principal "Entrar no grupo do WhatsApp", secundária "Ver no GitHub".
   No pé, as ondas do Encontro das Águas.
2. **Por que aprender Java?** e **Venha ser feliz com qualquer linguagem**
3. **Sobre a comunidade** (história)
4. **Citação**
5. **Mas por que participar de uma comunidade?** (quatro cards)
6. **Eventos**: carrossel (`slider-event`) e, logo abaixo, **Lives no YouTube** (`lives-youtube`)
7. **Perguntas frequentes**
8. **Comunidades e parceiros** (marquee)
9. **Contato**: WhatsApp primeiro, Discord depois

Header (`header-landing-page`), rodapé (`footer`) e o botão de tema (`button-toggle-dark-light`) são componentes próprios.

### Adicionar um evento ao carrossel

Edite o array `events` em `src/app/page/slider-event/slider-event.component.ts`. Cada evento tem `status`
(`next` para o destaque, `past` para os que já aconteceram, `soon` para os sem data), `label`, `title`, `desc`,
`img` (coloque a imagem em `src/assets/`), `imgAlt`, `date` e, opcionalmente, `route` (página interna) e
`link`/`linkLabel` (link externo). O primeiro item é o destaque. Mantenha o próximo grande evento em primeiro lugar.

### Lives do YouTube

- Os dados ficam em `src/app/page/lives-youtube/lives.data.json`.
- `npm run update:lives` (`scripts/update-lives.mjs`) lê o RSS público do canal (não precisa de chave de API),
  junta com a lista que já existe (o feed só traz os 15 vídeos mais recentes), descarta entradas duplicadas
  da mesma live e mantém o arquivo se o feed falhar.
- O deploy roda esse comando antes do build e republica toda segunda, então lives novas entram sozinhas.
- A primeira live do canal fica em destaque com um print próprio (`src/assets/live-ia-na-vida-do-dev.jpeg`),
  definido em `CUSTOM_IMAGES` no componente.
- A seção só é baixada quando chega perto da tela, para não pesar no bundle inicial.

### Parceiros

Os logos ficam em `src/assets/parceiros/`. Para adicionar uma comunidade:

1. Coloque o logo oficial (SVG ou PNG com fundo transparente) em `src/assets/parceiros/`.
2. Adicione ao array `partners` da home (`landing-page-inicio.component.ts`). Se o logo for branco,
   marque `invertOnLight: true` para ele ficar escuro no tema claro.
3. Se a comunidade apoia o Java Day, adicione também ao array `partners` de `java-day.component.ts`.

## Java Day (`src/app/page/java-day`, rota `/javaday`)

Seções: hero com contagem regressiva, por que ir, trilhas, palestrantes, comunidade e parceiros, ingressos,
perguntas frequentes e chamada final. No celular há uma barra fixa com o botão de compra.

Onde mudar cada coisa (tudo em `java-day.component.ts`, salvo indicação):

| O quê | Onde |
| --- | --- |
| Link do Sympla | `ticketUrl` |
| Data e hora (contagem regressiva) | `eventStart` (horário de Manaus, UTC-4) |
| Trilhas | `topics` |
| Palestrantes | Hoje cada trilha mostra "A confirmar" no template. Quando os nomes saírem, troque pelos dados reais |
| Perguntas frequentes | `faqs` |
| Comunidades parceiras | `partners` |
| Preços | Template, seção de ingressos (hoje: R$ 25 o ingresso, até 5x; R$ 50 com camisa, até 12x) e o FAQ |
| Cores | `java-day.theme.css` |
| Navegação e animações | `java-day.motion.css` |

Confira preços e regras de cancelamento no Sympla antes de publicar; a página precisa bater com a venda.

## Histórico do redesign (2026)

O redesign da página do Java Day e da home foi feito em um PR só. Principais decisões:

- Passada de design com o unslop: sem gradientes, brilhos e emojis; tipografia e espaçamento consistentes.
- Paletas escolhidas pela comunidade: Floresta no Java Day; Rio Negro e Encontro das Águas na home.
- Fonte Tribeca, a mesma do logo, nos títulos curtos; Roboto no resto.
- WhatsApp virou a ação principal da comunidade (o grupo é onde a conversa acontece); Discord continua no contato.
- Correções que vieram junto: âncoras do Java Day que levavam para a home, tema claro da home que nunca
  aparecia, preço do ingresso simples (R$ 25, até 5x) e itens de acessibilidade apontados pelo axe.
- Performance: `/javaday` e a seção de lives carregam sob demanda; o bundle inicial ficou em cerca de 472 kB.
