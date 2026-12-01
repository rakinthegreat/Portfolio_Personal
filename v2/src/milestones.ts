// Milestones: things done on the desk, kept in this browser for good. They're never listed in the app; the desk
// photo shows the best three earned (by tier, then in this list's order), ticked at its top right in tier colours.

export type Tier = 'exceptional' | 'rare' | 'common';
interface Milestone { id: string; tier: Tier; title: string; /** earning this one makes another redundant on the photo */ over?: string }

// best first: tiers top-down, and within a tier, in order of worth
const LIST: Milestone[] = [
  { id: 'song', tier: 'exceptional', title: 'Unlocked Our Favorite Song' },
  { id: 'tissues-empty', tier: 'exceptional', title: 'Emptied the tissues' },
  { id: 'wipe', tier: 'rare', title: 'Learned to wipe coffee', over: 'spill' },
  { id: 'mice', tier: 'rare', title: 'Birthed several mice' },
  { id: 'punch', tier: 'rare', title: 'Relieved stress punching it out' },
  { id: 'spill', tier: 'common', title: 'Spilled the coffee' },
  { id: 'toy', tier: 'common', title: 'Made a toy' },
  { id: 'scratch', tier: 'common', title: 'Scratched the books' },
  { id: 'pot-clean', tier: 'common', title: 'Broke and cleaned up the flower pot', over: 'pot' },
  { id: 'pot', tier: 'common', title: 'Broke the flower pot' },
  { id: 'phone', tier: 'common', title: 'Used the smartphone' },
  { id: 'laptop', tier: 'common', title: 'Explored the projects on laptop' },
  { id: 'print', tier: 'common', title: 'Printed the resume' },
];

const KEY = 'milestones-v1';
const read = (): Set<string> => {
  try {
    const a = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return new Set(Array.isArray(a) ? a.filter((x) => typeof x === 'string') : []);
  } catch {
    return new Set();
  }
};

/** Done: remembered from now on (quietly; nothing shows until the photo). */
export function earn(id: string) {
  const got = read();
  if (got.has(id)) return;
  got.add(id);
  try {
    localStorage.setItem(KEY, JSON.stringify([...got]));
  } catch {
    /* private mode: it just isn't kept */
  }
}

/** The best `n` earned, for the photo. */
export function topMilestones(n = 3): { title: string; tier: Tier }[] {
  const got = read();
  const hidden = new Set(LIST.filter((m) => got.has(m.id) && m.over).map((m) => m.over));
  return LIST.filter((m) => got.has(m.id) && !hidden.has(m.id)).slice(0, n).map(({ title, tier }) => ({ title, tier }));
}
