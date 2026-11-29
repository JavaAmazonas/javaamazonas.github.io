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

/** Fonte de títulos usada só nesta página: carregada aqui para não pesar no resto do site. */
const DISPLAY_FONT_ID = 'jd-display-font';
const DISPLAY_FONT_URL =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..600&display=swap';

@Component({
  selector: 'app-java-day',
  imports: [RouterLink],
  templateUrl: './java-day.component.html',
  styleUrl: './java-day.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JavaDayComponent {
  readonly ticketUrl = 'https://www.sympla.com.br/evento/java-day-amazonas-2027-1-edicao/3554831';

  /** 23/01/2027 às 14h, horário de Manaus (UTC-4). */
  private readonly eventStart = new Date('2027-01-23T14:00:00-04:00').getTime();

  readonly countdown = signal<Countdown>(this.computeCountdown());
  readonly started = signal(Date.now() >= this.eventStart);
  readonly openFaq = signal<number | null>(null);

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
    this.loadDisplayFont();

    const id = setInterval(() => {
      this.countdown.set(this.computeCountdown());
      this.started.set(Date.now() >= this.eventStart);
    }, 1000);
    this.destroyRef.onDestroy(() => clearInterval(id));

    afterNextRender(() => this.followPointer());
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
    if (win.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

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

  private loadDisplayFont(): void {
    const doc = this.doc;
    if (doc.getElementById(DISPLAY_FONT_ID)) return;
    const link = doc.createElement('link');
    link.id = DISPLAY_FONT_ID;
    link.rel = 'stylesheet';
    link.href = DISPLAY_FONT_URL;
    doc.head.appendChild(link);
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
