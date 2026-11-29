import { ChangeDetectionStrategy, Component } from '@angular/core';
import data from './lives.data.json';

interface Live {
  id: string;
  url: string;
  topic: string;
  speaker: string;
  date: string;
  thumb: string;
}

/** Imagens próprias para lives específicas (print da transmissão no lugar da thumb do YouTube). */
const CUSTOM_IMAGES: Record<string, { src: string; alt: string }> = {
  gDnvbuLYyGM: {
    src: 'assets/live-ia-na-vida-do-dev.jpeg',
    alt: 'Transmissão ao vivo da Java Amazonas no StreamYard com o Prof. Isidro e dois membros da comunidade',
  },
};

const monthYear = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric', timeZone: 'America/Manaus' });

/** "Tema | Palestrante | Java Amazonas" vira tema e palestrante. */
function toLive(video: { id: string; title: string; published: string }): Live {
  const parts = video.title
    .split('|')
    .map((p) => p.trim())
    .filter((p) => p && p.toLowerCase() !== 'java amazonas');
  return {
    id: video.id,
    url: `https://www.youtube.com/watch?v=${video.id}`,
    topic: parts[0] ?? video.title,
    speaker: parts.slice(1).join(' · '),
    date: monthYear.format(new Date(video.published)),
    thumb: `https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`,
  };
}

@Component({
  selector: 'app-lives-youtube',
  templateUrl: './lives-youtube.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LivesYoutubeComponent {
  readonly channelUrl = 'https://www.youtube.com/@javaamazonas';
  readonly streamsUrl = 'https://www.youtube.com/@javaamazonas/streams';

  /** Do mais novo para o mais antigo (o feed já vem assim; ordenamos por garantia). */
  private readonly lives = [...data.videos]
    .sort((a, b) => b.published.localeCompare(a.published))
    .map(toLive);

  /** A primeira live do canal fica em destaque; as mais recentes aparecem ao lado. */
  readonly first = this.lives[this.lives.length - 1];
  readonly firstImage = CUSTOM_IMAGES[this.first.id] ?? { src: this.first.thumb, alt: '' };
  readonly firstDate = this.first.id === 'gDnvbuLYyGM' ? '3 de agosto de 2026' : this.first.date;
  readonly recent = this.lives.filter((l) => l.id !== this.first.id).slice(0, 4);
  readonly total = this.lives.length;
}
