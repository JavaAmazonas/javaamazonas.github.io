# Design system do site Java Amazonas

O que usar ao criar ou mudar uma tela. A direção visual do redesign veio da passada de design
do [unslop](https://github.com/heydamir/unslop), de Damir Sokolovsky, licença CC BY 4.0: tela calma,
um único momento rico por tela, nada de gradiente, brilho ou emoji como decoração.

## Paletas

O site tem duas famílias de cor, escolhidas pela comunidade.

### Home: "Rio Negro" (escuro) e "Encontro das Águas" (claro)

A home usa as classes `gray-*` e `zinc-*` do Tailwind, redefinidas em `src/styles.css`. A escala vai da
areia do Solimões (claro) à água escura do Rio Negro (escuro).

| Token | Cor | Uso típico |
| --- | --- | --- |
| `gray-900` | `#0d0f13` | Fundo da página no escuro; texto principal no claro |
| `gray-800` | `#14171d` | Seções alternadas no escuro |
| `gray-700` | `#2a2f38` | Bordas no escuro; texto forte no claro |
| `gray-600` | `#4d525c` | Texto secundário no claro |
| `gray-500` | `#5e636e` | Texto de apoio no claro (passa 4,5:1 na areia) |
| `gray-400` | `#a4a9b4` | Texto secundário no escuro |
| `gray-200` | `#e1d9cb` | Bordas no claro |
| `zinc-300` | `#f4efe6` | Fundo da página no claro (areia) |
| `zinc-200` | `#faf7f1` | Seções alternadas no claro |
| `green-700/800` | Tailwind | Botão principal (WhatsApp) e links; use 800 para texto em fundo claro |

### Java Day: "Floresta"

A página `/javaday` tem tokens próprios em `src/app/page/java-day/java-day.theme.css`, no `:host`
(não vazam para o resto do site).

| Token | Cor | Uso |
| --- | --- | --- |
| `--jd-bg` | `#111411` | Fundo |
| `--jd-deep` | `#0c0f0c` | Seções alternadas |
| `--jd-card` | `#171b17` | Cards |
| `--jd-raised` | `#20251f` | Botão secundário, superfície elevada |
| `--jd-line` | texto a 8% | Bordas finas |
| `--jd-text` / `--jd-text-2` / `--jd-muted` | `#ecefe8` / `#a7ada2` / `#8a9185` | Três níveis de texto |
| `--jd-accent` | `#e0803f` | Terracota da placa do logo: ação principal e destaques |
| `--jd-leaf` | `#7cc46a` | Verde-folha, só nos ícones de check |

Outras opções estudadas (Rio Negro, Grafite e Duke, Encontro das Águas) ficaram registradas no PR do redesign.
Trocar a paleta do Java Day é só mudar os valores em `java-day.theme.css`.

## Tipografia

| Família | Onde | Por quê |
| --- | --- | --- |
| **Tribeca** (`font-family: jungle`) | Título da home, título do Java Day, títulos curtos de seção, preços, contagem | É a fonte da identidade ("JAVA AMAZONAS" do logo). Só maiúsculas: use em textos curtos |
| **Roboto** | Todo o resto: parágrafos, frases longas, botões, cards | Leitura |

- A Tribeca é declarada em `src/app/app.component.css` (`@font-face` "jungle", arquivo em
  `src/assets/fonts/Tribeca.ttf`, licença 1001Fonts FFC, uso comercial permitido).
- Pesos 400 a 500; títulos sem `font-black`.
- Sem rótulos em caixa alta com espaçamento largo; use frase normal.
- Números de preço e contagem com `tabular-nums`.

## Ícones

Em código novo, SVG inline no estilo lucide: traço 1,5, 16 ou 18 px, cor do texto (`currentColor`), `aria-hidden="true"`. A home ainda tem ícones antigos (Bootstrap Icons, Font Awesome) a migrar aos poucos.
Nada de emoji como ícone.

## Movimento

Curva única: `cubic-bezier(0.22, 1, 0.36, 1)`. Durações: 150 ms em hover/press, 200 a 250 ms em menus,
400 a 900 ms em entradas. Anime só `transform` e `opacity`. Tudo desliga com `prefers-reduced-motion`.

| Padrão | Onde | Arquivo |
| --- | --- | --- |
| Título que sobe de dentro de uma máscara | Hero da home | `landing-page-inicio.motion.css` (`.cine-line`) |
| Duke que afunda com profundidade ao rolar | Hero da home | `.cine-depth` |
| Ondas "Encontro das Águas" ligadas à rolagem | Pé do hero da home | `.cine-water-a/b` |
| Revelação de seções ao rolar, escalonada | Home e Java Day | `.cine-reveal`, `.jd-reveal`, `.jd-item` (variável `--i`) |
| Marquee de parceiros (pausa no hover/foco) | Home | `.cine-marquee` |
| Cocar que brota e balança no hover; anéis de árvore com parallax X/Y | Hero do Java Day | `java-day.component.css`, `followPointer()` no TS |
| Palavra que gira entre as trilhas | Hero do Java Day | `.jd-flip` |
| Borda do ingresso que acende sob o cursor | Ingressos do Java Day | `.jd-spot` |

Movimento que só enfeita e não para (pulsar, brilho, flutuar sem fim) fica de fora.

## Padrões de componente

- **Ingresso com picote** (`.jd-pass`): cartão com dois recortes laterais feitos com `mask` e linha tracejada.
  É a assinatura do Java Day.
- **Header de vidro** da home: `bg-*/70` com `backdrop-blur-xl`. Não use `opacity` no header inteiro,
  isso deixa o texto translúcido.
- **Navegação do Java Day**: links no header no desktop e pílula de ícones no celular, com scroll-spy
  (barra terracota na seção atual).
- **Cantos**: botões e campos 8 px (`rounded-lg`), cards 12 a 16 px (`rounded-xl`/`rounded-2xl`).
- **Alvos de toque** com pelo menos 44 px de altura nos botões principais.

## Acessibilidade

- Contraste de texto 4,5:1 nos dois temas da home e no Java Day.
- Links dentro de texto sublinhados.
- Botões e links só com ícone com `aria-label`.
- Conteúdo duplicado só por efeito visual (ex.: segunda volta do marquee) com `aria-hidden` e `tabindex="-1"`.
- Antes de abrir PR que mexe em interface, rode o axe nos dois temas e com movimento reduzido.
