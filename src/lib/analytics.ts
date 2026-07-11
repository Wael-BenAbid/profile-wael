import { doc, increment, setDoc } from 'firebase/firestore';
import { db } from './firebase';

function todayId() {
  return new Date().toISOString().slice(0, 10);
}

/** One Firestore write per pageview — stays far under the Spark (free) daily quota. */
export function trackVisit() {
  const ref = doc(db, 'analytics_daily', todayId());
  setDoc(ref, { visits: increment(1) }, { merge: true }).catch(() => {});
}

/** One Firestore write per click on a social badge / WhatsApp button. */
export function trackSocialClick(platform: string) {
  const ref = doc(db, 'analytics_daily', todayId());
  setDoc(ref, { socials: { [platform]: increment(1) } }, { merge: true }).catch(() => {});
}
