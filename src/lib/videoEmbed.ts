export type VideoKind = 'youtube' | 'vimeo' | 'direct';

export function getVideoKind(url: string): VideoKind {
  if (/youtube\.com|youtu\.be/.test(url)) return 'youtube';
  if (/vimeo\.com/.test(url)) return 'vimeo';
  return 'direct';
}

export function getYoutubeThumbnail(url: string): string | null {
  const idMatch = url.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{6,})/);
  return idMatch ? `https://img.youtube.com/vi/${idMatch[1]}/hqdefault.jpg` : null;
}

export function getEmbedUrl(url: string): string | null {
  const kind = getVideoKind(url);
  if (kind === 'youtube') {
    const idMatch = url.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{6,})/);
    return idMatch ? `https://www.youtube.com/embed/${idMatch[1]}` : null;
  }
  if (kind === 'vimeo') {
    const idMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    return idMatch ? `https://player.vimeo.com/video/${idMatch[1]}` : null;
  }
  return null;
}
