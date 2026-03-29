import { Community } from '@/types';

export const communities: Community[] = [
  {
    slug: 'berlin-dawn-runners',
    name: 'Berlin Dawn Runners',
    shortDescription: 'Early morning runs through the city before it wakes up.',
    description:
      'We meet at sunrise and take over the empty streets before Berlin gets going. Routes change weekly — sometimes Tiergarten, sometimes along the Spree, sometimes into hidden corners most people walk past. All paces welcome. Expect good conversation and strong coffee after.',
    category: 'Run Club',
    neighborhood: 'Prenzlauer Berg',
    days: ['Tuesday', 'Saturday'],
    schedule: 'Tuesdays & Saturdays, 6:30am',
    nextMeeting: 'Saturday, 5 April 2026',
    coverImage:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format&fit=crop&q=80',
    instagramHandle: null,
  },
  {
    slug: 'supper-society-berlin',
    name: 'Supper Society Berlin',
    shortDescription: 'Long-table dinners with strangers who become regulars.',
    description:
      'A rotating cast of hosts, neighbourhoods, and menus — but always the same format: one long table, strangers seated together, no phones during the meal. Dinners happen once a month in a different Berlin apartment. Attendance is capped at 14. The food is always too good to rush.',
    category: 'Dinner Club',
    neighborhood: 'Mitte',
    days: ['Friday'],
    schedule: 'First Friday of the month, 7:30pm',
    nextMeeting: 'Friday, 3 April 2026',
    coverImage:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&auto=format&fit=crop&q=80',
    instagramHandle: null,
  },
  {
    slug: 'the-berlin-book-collective',
    name: 'The Berlin Book Collective',
    shortDescription: 'No theme, no rules — just books worth talking about.',
    description:
      'We read one book a month and spend two hours pulling it apart. Not a fan club — critical and honest conversation is the point. Sometimes we disagree loudly. We meet in different bookshops and bars around Kreuzberg. Suggestion: actually finish the book.',
    category: 'Book Club',
    neighborhood: 'Kreuzberg',
    days: ['Wednesday'],
    schedule: 'Last Wednesday of the month, 7pm',
    nextMeeting: 'Wednesday, 30 April 2026',
    coverImage:
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&auto=format&fit=crop&q=80',
    instagramHandle: null,
  },
  {
    slug: 'friedrichshain-fc-sunday',
    name: 'Friedrichshain FC Sunday',
    shortDescription: 'Casual five-a-side football every Sunday morning.',
    description:
      'We hire the same pitch every Sunday, show up, pick teams, and play. No leagues, no referees, no drama. Skill levels range from "former youth player" to "genuinely dangerous to both teams." Just bring boots, water, and a willingness to lose occasionally.',
    category: 'Sports',
    neighborhood: 'Friedrichshain',
    days: ['Sunday'],
    schedule: 'Sundays, 10am',
    nextMeeting: 'Sunday, 6 April 2026',
    coverImage:
      'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=800&auto=format&fit=crop&q=80',
    instagramHandle: null,
  },
  {
    slug: 'neukolln-night-runners',
    name: 'Neukölln Night Runners',
    shortDescription: 'Evening runs lit by streetlights and city glow.',
    description:
      'There is something different about running Neukölln at night — the streets look different, feel different. We meet twice a week after dark, run 8–12km through the neighbourhood, and debrief at a local Späti. All levels welcome; we split into pace groups from week two.',
    category: 'Run Club',
    neighborhood: 'Neukölln',
    days: ['Monday', 'Thursday'],
    schedule: 'Mondays & Thursdays, 8pm',
    nextMeeting: 'Thursday, 3 April 2026',
    coverImage:
      'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&auto=format&fit=crop&q=80',
    instagramHandle: null,
  },
  {
    slug: 'charlottenburg-chess-circle',
    name: 'Charlottenburg Chess Circle',
    shortDescription: 'Serious games, casual atmosphere, good wine.',
    description:
      'We meet in a quiet wine bar in Charlottenburg, set up boards, and play. Beginners get paired with patient partners. More experienced players find opponents fast. There is no formal structure — show up, play a game, stay for one or four. The wine list is genuinely good.',
    category: 'Sports',
    neighborhood: 'Charlottenburg',
    days: ['Wednesday'],
    schedule: 'Wednesdays, 7pm',
    nextMeeting: 'Wednesday, 2 April 2026',
    coverImage:
      'https://images.unsplash.com/photo-1528819622765-d6bcf132f793?w=800&auto=format&fit=crop&q=80',
    instagramHandle: null,
  },
  {
    slug: 'long-table-berlin',
    name: 'Long Table Berlin',
    shortDescription: 'Communal cooking and eating in Mitte every other week.',
    description:
      'Twelve people. One kitchen. Everyone cooks. We pick a cuisine, divide up the courses, and cook together before sitting down to eat. The process matters as much as the meal. Previous editions: Georgian, Levantine, Oaxacan. Next up: open to suggestions.',
    category: 'Dinner Club',
    neighborhood: 'Mitte',
    days: ['Saturday'],
    schedule: 'Every other Saturday, 5pm',
    nextMeeting: 'Saturday, 12 April 2026',
    coverImage:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    instagramHandle: null,
  },
  {
    slug: 'kreuzberg-reads',
    name: 'Kreuzberg Reads',
    shortDescription: 'Short stories and essays read aloud, then discussed.',
    description:
      'We focus on short form — stories, essays, long reads — so nobody drowns in homework. Each session one piece is read aloud in full, then discussed. Sometimes the discussion goes wildly off-topic. That is fine. We meet in a back room at a Kreuzberg bar that lets us take over on Sunday afternoons.',
    category: 'Book Club',
    neighborhood: 'Kreuzberg',
    days: ['Sunday'],
    schedule: 'Every other Sunday, 3pm',
    nextMeeting: 'Sunday, 13 April 2026',
    coverImage:
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&auto=format&fit=crop&q=80',
    instagramHandle: null,
  },
  {
    slug: 'prenzlauer-pool-club',
    name: 'Prenzlauer Pool Club',
    shortDescription: 'Lap swimming with a group that takes it seriously.',
    description:
      'We book a lane together at a public pool in Prenzlauer Berg and swim structured sets. Not a performance squad — more like people who want accountability and company to stay consistent. Sessions are 75 minutes including warm-down. Ability: at minimum comfortable swimming 25m continuously.',
    category: 'Sports',
    neighborhood: 'Prenzlauer Berg',
    days: ['Tuesday', 'Friday'],
    schedule: 'Tuesdays & Fridays, 7am',
    nextMeeting: 'Tuesday, 1 April 2026',
    coverImage:
      'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&auto=format&fit=crop&q=80',
    instagramHandle: null,
  },
  {
    slug: 'the-sunday-table',
    name: 'The Sunday Table',
    shortDescription: 'Slow Sunday lunches in Neukölln — open door, open table.',
    description:
      'Every third Sunday, someone hosts a long lunch in their flat in Neukölln. Guests bring a dish or a bottle. The table fills up, nobody rushes, the afternoon disappears. Designed for people who have moved to Berlin and want to meet people outside of bars. Spots fill within 48 hours of announcement.',
    category: 'Dinner Club',
    neighborhood: 'Neukölln',
    days: ['Sunday'],
    schedule: 'Every third Sunday, 1pm',
    nextMeeting: 'Sunday, 20 April 2026',
    coverImage:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80',
    instagramHandle: null,
  },
];
