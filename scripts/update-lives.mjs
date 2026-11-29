#!/usr/bin/env node
// Atualiza src/app/page/lives-youtube/lives.data.json com os vídeos do canal
// Java Amazonas no YouTube, lendo o feed RSS público (não precisa de chave de API).
// Roda no deploy antes do build. Junta o feed com a lista atual (o feed só traz os 15
// mais recentes). Se o feed falhar, mantém o arquivo como está.
import { readFile, writeFile } from 'node:fs/promises';

const FILE = new URL('../src/app/page/lives-youtube/lives.data.json', import.meta.url);
const current = JSON.parse(await readFile(FILE, 'utf8'));
const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${current.channelId}`;

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const pick = (xml, tag) => xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`))?.[1]?.trim() ?? '';

try {
  const res = await fetch(feedUrl, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
    id: pick(e, 'yt:videoId'),
    title: decode(pick(e, 'title')),
    published: pick(e, 'published'),
    views: Number(e.match(/<media:statistics views="(\d+)"/)?.[1] ?? 0),
  }));

  // O feed só traz os 15 vídeos mais recentes: junta com a lista que já existe
  // para não perder as lives antigas (a primeira live fica em destaque na home).
  const known = current.videos.map((v) => ({ ...v, views: 0 }));
  const feedIds = new Set(entries.map((v) => v.id));

  // O feed às vezes traz a mesma live duas vezes (agendamento + gravação):
  // fica a versão com mais visualizações.
  const byTitle = new Map();
  for (const v of [...entries, ...known.filter((k) => !feedIds.has(k.id))]) {
    const seen = byTitle.get(v.title);
    if (v.id && (!seen || v.views > seen.views)) byTitle.set(v.title, v);
  }
  const videos = [...byTitle.values()]
    .sort((a, b) => b.published.localeCompare(a.published))
    .map(({ id, title, published }) => ({ id, title, published }));

  if (!videos.length) throw new Error('feed sem vídeos');
  await writeFile(FILE, JSON.stringify({ ...current, updatedAt: new Date().toISOString(), videos }, null, 2) + '\n');
  console.log(`lives.data.json: ${videos.length} vídeos`);
} catch (error) {
  console.warn(`Não deu para ler o feed do YouTube (${error.message}); mantendo lives.data.json.`);
}
