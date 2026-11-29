# AGENTS.md

Guia para quem vai mexer no site da Java Amazonas, seja pessoa ou agente de IA.
Leia antes de alterar código. Detalhes de visual em [`doc/design-system.md`](doc/design-system.md)
e mapa das páginas em [`doc/site.md`](doc/site.md).

## O projeto

Site da comunidade Java Amazonas (https://javaamazonas.com.br), publicado no GitHub Pages.

- Angular 22, componentes standalone, zone.js
- Tailwind CSS v4 (`@import "tailwindcss"` em `src/styles.css`)
- Embla Carousel no carrossel de eventos da home
- Sem backend: dados ficam em arquivos do próprio repositório

## Comandos

```bash
npm ci                                   # instala exatamente o que está no package-lock.json
npm start                                # servidor de desenvolvimento (ng serve)
npm run build -- --configuration production
npm test -- --no-watch --browsers=ChromeHeadless
npm run update:lives                     # atualiza as lives do YouTube (veja doc/site.md)
```

O CI (`.github/workflows/ci.yml`) roda `npm ci`, o build de produção e os testes em todo PR.

## Rotas

| Rota | Componente | Observação |
| --- | --- | --- |
| `/` | `page/landing-page-inicio` | Home, carregada no bundle inicial |
| `/javaday` | `page/java-day` | Landing do Java Day, carregada sob demanda (`loadComponent`) |
| `**` | `not-found` | 404 |

## Convenções

- Branches a partir do `main`, com prefixo: `feat/`, `fix/`, `chore/`, `docs/`, `ci/`.
- Commits e título do PR no padrão `type(scope): subject`, por exemplo `feat(page): add collaborators page`.
- PR segue o template em `.github/workflows/PULL_REQUEST_TEMPLATE.md`, com print de antes e depois quando muda a interface.
- Textos do site em português, sem exclamação em botões e títulos, sem emoji como ícone.
- Ícones novos: SVG inline no estilo lucide (traço 1,5, 16 ou 18 px, `aria-hidden="true"`). A home ainda tem alguns ícones antigos (Bootstrap Icons, Font Awesome); troque quando mexer na seção.

## Regras que já pegaram gente

1. **Links internos com âncora.** O `index.html` tem `<base href="/">`. Um `href="#secao"` vira `/#secao`
   e leva para a home. Na página do Java Day use `href="/javaday#secao"` com `(click)="goTo('secao', $event)"`.
2. **Tema claro e escuro da home.** O `index.html` começa com `class="dark"`. O toggle
   (`button-toggle-dark-light`) precisa remover a classe oposta ao trocar, senão o tema claro nunca aparece.
   A escolha fica em `localStorage.theme`.
3. **A escala `gray` e `zinc` do Tailwind foi redefinida** em `src/styles.css` (`@theme`) com as cores da home.
   Qualquer `bg-gray-*`, `text-zinc-*` etc. usa essas cores. A página do Java Day não usa `gray`/`zinc`;
   ela tem tokens próprios (`--jd-*`).
4. **Budgets do Angular** (`angular.json`): bundle inicial com aviso em 500 kB, CSS de cada componente
   com aviso em 2 kB e erro em 4 kB. Se o CSS de um componente crescer, separe em mais de um arquivo
   (`styleUrls`), como `java-day.theme.css` e `java-day.motion.css`. Coisas pesadas abaixo da dobra carregam
   sob demanda (veja a seção de lives em `landing-page-inicio.component.ts`).
5. **Movimento sempre com saída.** Toda animação desliga com `prefers-reduced-motion: reduce`.
   Anime só `transform` e `opacity`.
6. **Acessibilidade.** Botão ou link só com ícone precisa de `aria-label`; link no meio de texto precisa
   de sublinhado; contraste mínimo 4,5:1 para texto. A meta é 0 violações no axe (WCAG 2 A/AA) nos dois temas.
7. **CSS do Java Day fica no componente.** Nada de estilos da página do evento em `src/styles.css`.

## Deploy

`.github/workflows/deploy.yml` publica no GitHub Pages a cada push no `main`, ao rodar manualmente e
toda segunda-feira (para pegar lives novas). Antes do build ele roda `npm run update:lives`.
Ele também copia o `index.html` para `404.html`, porque o GitHub Pages não tem rewrite de rotas.
