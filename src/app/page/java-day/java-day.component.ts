import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

@Component({
  selector: 'app-java-day',
  imports: [RouterLink],
  templateUrl: './java-day.component.html',
  styleUrls: ['./java-day.theme.css', './java-day.component.css', './java-day.motion.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-theme]': 'theme()' },
})
export class JavaDayComponent {
  readonly ticketUrl = 'https://www.sympla.com.br/evento/java-day-amazonas-2027-1-edicao/3554831';

  /** 23/01/2027 às 14h, horário de Manaus (UTC-4). */
  private readonly eventStart = new Date('2027-01-23T14:00:00-04:00').getTime();

  readonly countdown = signal<Countdown>(this.computeCountdown());
  readonly started = signal(Date.now() >= this.eventStart);
  readonly openFaq = signal<number | null>(null);

  /** Seções da navegação (header no desktop, pílula no celular). Ícones: lucide. */
  readonly nav = [
    { id: 'trilhas', label: 'Trilhas', icon: 'm12 2 9 5-9 5-9-5z M3 12l9 5 9-5 M3 17l9 5 9-5' },
    { id: 'palestrantes', label: 'Palestrantes', icon: 'M12 19v3 M19 10v2a7 7 0 0 1-14 0v-2 M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z' },
    { id: 'ingressos', label: 'Ingressos', icon: 'M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z M13 5v2 M13 17v2 M13 11v2' },
    { id: 'duvidas', label: 'Dúvidas', icon: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3 M12 17h.01' },
  ];
  readonly active = signal<string | null>(null);

  /**
   * Tema: escuro (Rio Negro) ou claro (Encontro das Águas). Mesma lógica do toggle
   * da home: vale a escolha salva em localStorage "theme"; sem escolha, segue o navegador.
   */
  readonly theme = signal<'dark' | 'light'>('dark');
  private themeChosen = false;

  /** Palavra do hero que gira entre as trilhas. */
  private readonly flipWords = ['Java moderno', 'IA com Java', 'computação quântica', 'carreira'];
  private readonly flipIndex = signal(0);
  readonly flipWord = () => this.flipWords[this.flipIndex() % this.flipWords.length];

  private readonly hero = viewChild<ElementRef<HTMLElement>>('hero');
  private readonly doc = inject(DOCUMENT);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  readonly benefits = [
    'Sair sabendo o que mudou no Java e no Spring e o que já dá para usar amanhã',
    'Ver IA de verdade rodando em Java com LangChain4j e Spring AI',
    'Entender o caminho para vagas nacionais e internacionais sem sair do Amazonas',
    'Conhecer gente da área: indicação ainda é o atalho mais rápido para a próxima vaga',
  ];

  /** Comunidades parceiras (logos em src/assets/parceiros). */
  readonly partners = [
    { name: 'NorteJS', logo: 'assets/parceiros/nortejs.svg', href: 'https://nortejs.js.org/', w: 41, h: 36, round: false },
    { name: 'PHP Manaus', logo: 'assets/parceiros/php-manaus.png', logoLight: 'assets/parceiros/php-manaus-dark.png', href: 'https://phpmanaus.com.br/', w: 51, h: 36, round: false },
    { name: 'Power BI Manaus', logo: 'assets/parceiros/power-bi-manaus.png', href: 'https://linktr.ee/powerbimanaus', w: 36, h: 36, round: true },
  ];

  readonly topics = [
    {
      title: 'O Java de hoje',
      text: 'As versões mais recentes da linguagem e da JVM, as mudanças no ecossistema Spring e as boas práticas atuais.',
    },
    {
      title: 'IA com Java',
      text: 'LangChain4j, Spring AI, agentes e LLMs rodando no back-end: IA aplicada ao que você já usa no dia a dia.',
    },
    {
      title: 'Computação quântica',
      text: 'Uma introdução sem pré-requisitos ao que vem depois e a como isso chega até quem programa.',
    },
    {
      title: 'Carreira',
      text: 'Como crescer em tecnologia, continuar relevante na era da IA e conseguir vagas nacionais e internacionais morando no Amazonas.',
    },
  ];

  readonly faqs = [
    {
      q: 'Preciso ser especialista em Java?',
      a: 'Não. O evento é para devs Java e de outras linguagens, estudantes de computação e engenharia, gente curiosa sobre IA e quem está começando agora.',
    },
    {
      q: 'Qual a diferença entre os dois ingressos?',
      a: 'O ingresso custa R$ 25 e o ingresso com camisa, R$ 50. Os dois dão acesso a todas as palestras e ao networking; o de R$ 50 também inclui a camisa oficial do Java Day Amazonas 2027.',
    },
    {
      q: 'E se eu comprar e não puder ir?',
      a: 'Pelo Sympla você pode cancelar em até 7 dias após a compra, desde que faltem pelo menos 48h para o evento. Também dá para trocar o nome do participante uma vez, até 24h antes.',
    },
    {
      q: 'Posso parcelar?',
      a: 'Sim. No Sympla, o ingresso com camisa sai em até 12x e o ingresso simples em até 5x.',
    },
    {
      q: 'Onde e quando acontece?',
      a: 'Dia 23 de janeiro de 2027 (sábado), das 14h às 18h, no Venturus Centro de Inovação Tecnológica, na Rua Pará, 500, em Manaus.',
    },
  ];

  constructor() {
    this.initTheme();

    const id = setInterval(() => {
      this.countdown.set(this.computeCountdown());
      this.started.set(Date.now() >= this.eventStart);
    }, 1000);
    this.destroyRef.onDestroy(() => clearInterval(id));

    afterNextRender(() => {
      this.followPointer();
      this.spotlight();
      this.watchSections();
      if (!this.reducedMotion()) {
        const flip = setInterval(() => this.flipIndex.update((i) => i + 1), 2600);
        this.destroyRef.onDestroy(() => clearInterval(flip));
      }
    });
  }

  /**
   * Rolagem dentro da página. Com <base href="/">, um href="#secao" leva para a
   * home (/#secao); por isso o link aponta para /javaday#secao e o clique rola aqui.
   */
  goTo(id: string, event: Event): void {
    const target = this.doc.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: this.reducedMotion() ? 'auto' : 'smooth', block: 'start' });
    this.doc.defaultView?.history.replaceState(null, '', this.doc.location.pathname + '#' + id);
  }

  toggleTheme(): void {
    const next = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.themeChosen = true;
    try {
      this.doc.defaultView?.localStorage.setItem('theme', next);
    } catch {
      // Sem localStorage (modo privado): a escolha vale só nesta visita.
    }
    // Mantém o <html> igual ao da home, para a escolha valer ao voltar para lá.
    const root = this.doc.documentElement;
    root.classList.toggle('dark', next === 'dark');
    root.classList.toggle('light', next === 'light');
  }

  private initTheme(): void {
    const win = this.doc.defaultView;
    if (!win) return;
    let saved: string | null = null;
    try {
      saved = win.localStorage.getItem('theme');
    } catch {
      saved = null;
    }
    const system = win.matchMedia('(prefers-color-scheme: dark)');
    if (saved === 'dark' || saved === 'light') {
      this.theme.set(saved);
      this.themeChosen = true;
    } else {
      this.theme.set(system.matches ? 'dark' : 'light');
    }
    const follow = (event: MediaQueryListEvent) => {
      if (!this.themeChosen) this.theme.set(event.matches ? 'dark' : 'light');
    };
    system.addEventListener('change', follow);
    this.destroyRef.onDestroy(() => system.removeEventListener('change', follow));
  }

  private reducedMotion(): boolean {
    return !!this.doc.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /** Scroll-spy: marca a seção que está no meio da tela. */
  private watchSections(): void {
    const win = this.doc.defaultView;
    if (!win || !('IntersectionObserver' in win)) return;
    const ids = ['inicio', ...this.nav.map((n) => n.id)];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.active.set(entry.target.id === 'inicio' ? null : entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = this.doc.getElementById(id);
      if (el) io.observe(el);
    });
    this.destroyRef.onDestroy(() => io.disconnect());
  }

  /** Passa a posição do cursor para a borda dos ingressos (.jd-spot). */
  private spotlight(): void {
    const win = this.doc.defaultView;
    if (!win || !win.matchMedia('(hover: hover) and (pointer: fine)').matches || this.reducedMotion()) return;
    this.zone.runOutsideAngular(() => {
      const move = (event: PointerEvent) => {
        const card = (event.target as Element | null)?.closest?.('.jd-spot') as HTMLElement | null;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--sx', event.clientX - rect.left + 'px');
        card.style.setProperty('--sy', event.clientY - rect.top + 'px');
      };
      this.doc.addEventListener('pointermove', move, { passive: true });
      this.destroyRef.onDestroy(() => this.doc.removeEventListener('pointermove', move));
    });
  }

  toggleFaq(index: number): void {
    this.openFaq.update((current) => (current === index ? null : index));
  }

  pad(value: number): string {
    return value.toString().padStart(2, '0');
  }

  /**
   * Parallax X/Y do hero: as camadas (anéis, sombra, Duke) leem --mx/--my (-1 a 1)
   * e se movem em profundidades diferentes. Suavizado com lerp num rAF, fora do
   * Angular, só com mouse/trackpad e sem prefers-reduced-motion.
   */
  private followPointer(): void {
    const el = this.hero()?.nativeElement;
    const win = this.doc.defaultView;
    if (!el || !win) return;
    if (!win.matchMedia('(pointer: fine)').matches) return;
    if (this.reducedMotion()) return;

    this.zone.runOutsideAngular(() => {
      let targetX = 0;
      let targetY = 0;
      let x = 0;
      let y = 0;
      let frame = 0;

      const tick = () => {
        x += (targetX - x) * 0.08;
        y += (targetY - y) * 0.08;
        el.style.setProperty('--mx', x.toFixed(3));
        el.style.setProperty('--my', y.toFixed(3));
        const settled = Math.abs(targetX - x) + Math.abs(targetY - y) < 0.002;
        frame = settled ? 0 : win.requestAnimationFrame(tick);
      };
      const schedule = () => {
        if (!frame) frame = win.requestAnimationFrame(tick);
      };
      const move = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        targetX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        targetY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
        schedule();
      };
      const leave = () => {
        targetX = 0;
        targetY = 0;
        schedule();
      };

      el.addEventListener('pointermove', move, { passive: true });
      el.addEventListener('pointerleave', leave);
      this.destroyRef.onDestroy(() => {
        win.cancelAnimationFrame(frame);
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      });
    });
  }

  private computeCountdown(): Countdown {
    const diff = Math.max(0, this.eventStart - Date.now());
    return {
      days: Math.floor(diff / 86_400_000),
      hours: Math.floor((diff / 3_600_000) % 24),
      minutes: Math.floor((diff / 60_000) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }
}
