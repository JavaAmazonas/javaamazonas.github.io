import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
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
    inject(DestroyRef).onDestroy(() => clearInterval(id));
  }

  toggleFaq(index: number): void {
    this.openFaq.update((current) => (current === index ? null : index));
  }

  pad(value: number): string {
    return value.toString().padStart(2, '0');
  }

  private loadDisplayFont(): void {
    const doc = inject(DOCUMENT);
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
