/**
 * Turns a share link into something that can be shown inside an <iframe>.
 * Supports PDFs (served from /public/docs), Google Slides / Docs / Drive files and YouTube.
 */
export type Embed = { src: string; kind: 'pdf' | 'slides' | 'document' | 'youtube' | 'page'; open: string };

export function toEmbed(url: string): Embed {
  const u = url.trim();

  const yt = u.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return { src: `https://www.youtube-nocookie.com/embed/${yt[1]}`, kind: 'youtube', open: u };

  const slides = u.match(/docs\.google\.com\/presentation\/d\/([\w-]+)/);
  if (slides) return { src: `https://docs.google.com/presentation/d/${slides[1]}/embed?start=false&loop=false`, kind: 'slides', open: u };

  const doc = u.match(/docs\.google\.com\/(document|spreadsheets)\/d\/([\w-]+)/);
  if (doc) return { src: `https://docs.google.com/${doc[1]}/d/${doc[2]}/preview`, kind: 'document', open: u };

  const drive = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/);
  if (drive) return { src: `https://drive.google.com/file/d/${drive[1]}/preview`, kind: 'document', open: u };

  if (/\.pdf($|[?#])/i.test(u)) return { src: `${u}#view=FitH`, kind: 'pdf', open: u };

  return { src: u, kind: 'page', open: u };
}
