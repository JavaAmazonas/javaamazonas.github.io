import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import type { EmblaCarouselType } from 'embla-carousel';

type EventStatus = 'next' | 'past' | 'soon';

interface CommunityEvent {
  id: string;
  status: EventStatus;
  label: string;
  title: string;
  desc: string;
  img: string;
  imgAlt: string;
  date: string;
  /** Página interna (routerLink). */
  route?: string;
  /** Link externo (Sympla, Discord, GitHub). */
  link?: string;
  linkLabel?: string;
}

@Component({
  selector: 'app-slider-event',
  imports: [RouterLink],
  templateUrl: './slider-event.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SliderEventComponent {
  /** O evento principal vem primeiro e leva para a página do Java Day; o Sympla fica como segundo passo. */
  readonly events: CommunityEvent[] = [
    {
      id: 'java-day-2027',
      status: 'next',
      label: 'Próximo evento · 1ª edição',
      title: 'Java Day Amazonas 2027',
      desc: 'Uma tarde com Java moderno, IA no back-end, computação quântica e carreira, com quem vive isso todo dia, aqui em Manaus.',
      img: 'assets/java_AM_no_sides.png',
      imgAlt: 'Duke, mascote do Java, com cocar de folhas',
      date: 'Sáb, 23 de janeiro de 2027 · 14h às 18h · Venturus, Manaus',
      route: '/javaday',
      link: 'https://www.sympla.com.br/evento/java-day-amazonas-2027-1-edicao/3554831',
      linkLabel: 'Comprar no Sympla',
    },
    {
      id: 'confraternizacao-2026',
      status: 'past',
      label: 'Já aconteceu · confraternização',
      title: 'Confraternização de fim de ano',
      desc: 'Comunidade também é encontro fora do palco: a galera se reuniu à noite na Ponta Negra para comer, conversar e fechar o ano junto.',
      img: 'assets/confraternizacao-2026.jpeg',
      imgAlt: 'Membros da comunidade Java Amazonas reunidos à noite na Ponta Negra, sob luzes de Natal',
      date: '28 de novembro de 2026 · à noite · Ponta Negra',
    },
    {
      id: 'primeiro-evento',
      status: 'past',
      label: 'Já aconteceu',
      title: 'Primeiro evento da comunidade',
      desc: 'Abertura e boas-vindas: recebemos os participantes e apresentamos a comunidade Java Amazonas.',
      img: 'assets/encontro.jpeg',
      imgAlt: 'Participantes do primeiro encontro online da comunidade',
      date: '20 de novembro de 2023 · online',
      link: 'https://discord.com/invite/drYCpFH75g',
      linkLabel: 'Entrar no Discord',
    },
    {
      id: 'api-springboot-mongodb',
      status: 'past',
      label: 'Já aconteceu · workshop',
      title: 'Como criar uma API com Spring Boot e MongoDB',
      desc: 'Elian, diretamente de Itacoatiara-AM, mostrou como criar uma API com Spring Boot e MongoDB.',
      img: 'assets/encontro2.jpeg',
      imgAlt: 'Participantes do workshop online',
      date: '19 de janeiro de 2024 · online',
      link: 'https://github.com/Elian-beep/appstore',
      linkLabel: 'Ver o código',
    },
    {
      id: 'comunidade-engajada',
      status: 'soon',
      label: 'Em breve',
      title: 'Como criar uma comunidade mais engajada?',
      desc: 'Participação ativa, colaboração e cooperação, feedback construtivo, diversidade e inclusão: como construir uma comunidade mais vibrante e colaborativa.',
      img: 'assets/event-java.jpeg',
      imgAlt: 'Arte de um evento sobre programação em Java',
      date: 'Data a definir',
    },
    {
      id: 'linux',
      status: 'soon',
      label: 'Em breve',
      title: 'Por que o Linux mudou nossa forma de programar?',
      desc: 'Desde 1991, nas mãos de Linus Torvalds, o Linux virou mais que um sistema operacional e mudou a forma como programamos e interagimos com a tecnologia.',
      img: 'assets/linux.jpeg',
      imgAlt: 'Logo do Linux',
      date: 'Data a definir',
    },
  ];

  readonly canPrev = signal(false);
  readonly canNext = signal(false);
  readonly selected = signal(0);
  readonly snaps = signal<number[]>([]);

  private readonly viewport = viewChild.required<ElementRef<HTMLElement>>('viewport');
  private api?: EmblaCarouselType;
  private destroyed = false;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(async () => {
      // Embla carrega sob demanda, fora do bundle inicial da home.
      const { default: EmblaCarousel } = await import('embla-carousel');
      if (this.destroyed) return;
      const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const api = EmblaCarousel(this.viewport().nativeElement, {
        align: 'start',
        containScroll: 'trimSnaps',
        duration: reduceMotion ? 1 : 28,
      });
      const sync = () => {
        this.canPrev.set(api.canScrollPrev());
        this.canNext.set(api.canScrollNext());
        this.selected.set(api.selectedScrollSnap());
        this.snaps.set(api.scrollSnapList());
      };
      api.on('init', sync).on('select', sync).on('reInit', sync);
      sync();
      this.api = api;
    });
    destroyRef.onDestroy(() => {
      this.destroyed = true;
      this.api?.destroy();
    });
  }

  prev(): void {
    this.api?.scrollPrev();
  }

  next(): void {
    this.api?.scrollNext();
  }

  goTo(index: number): void {
    this.api?.scrollTo(index);
  }
}
