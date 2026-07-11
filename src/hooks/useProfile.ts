import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { defaultProfile, type Profile } from '@/lib/types';

export function useProfile() {
  const [profile, setProfile] = useState<Profile>(defaultProfile);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, 'settings', 'profile'),
      (snap) => {
        if (snap.exists()) {
          setProfile({ ...defaultProfile, ...snap.data() } as Profile);
        }
        setLoading(false);
      },
      () => setLoading(false),
    );
    return unsub;
  }, []);

  return { profile, loading };
}
