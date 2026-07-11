export type VideoKind = 'youtube' | 'vimeo' | 'instagram' | 'direct';

export function getVideoKind(url: string): VideoKind {
  if (/youtube\.com|youtu\.be/.test(url)) return 'youtube';
  if (/vimeo\.com/.test(url)) return 'vimeo';
  if (/instagram\.com/.test(url)) return 'instagram';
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
  if (kind === 'instagram') {
    const match = url.match(/instagram\.com\/(p|reel|tv)\/([a-zA-Z0-9_-]+)/);
    return match ? `https://www.instagram.com/${match[1]}/${match[2]}/embed` : null;
  }
  return null;
}
