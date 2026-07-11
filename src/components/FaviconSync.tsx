import { useEffect } from 'react';
import { useProfile } from '@/hooks/useProfile';

export default function FaviconSync() {
  const { profile } = useProfile();

  useEffect(() => {
    if (!profile.faviconUrl) return;
    let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = profile.faviconUrl;
  }, [profile.faviconUrl]);

  return null;
}
