import type { User, Track, Playlist, Comment, Genre, Notification, VerificationRequest } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'zheavenzy',
    email: 'info@zheavenzy.com',
    username: 'zheavenzy',
    displayName: 'Zheavenzy',
    bio: 'Het officiële platenlabel van Zheavenzy Records. De muzikale thuisbasis van Jamal Drenthe, Askylon, Rowu, Youandi, Raka VW, AR, Le3, Noddy North, Shawn Basterd, H.E.G. (High Educated Gangster), Andreea Comandaru en LVL BiBi. Vernieuwende sounds in Hip-Hop, Urban, R&B, Trap en Electronic.',
    avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1400&h=450&fit=crop',
    role: 'user',
    plan: 'label',
    verified: true,
    genre: 'Record Label • Urban / Hip-Hop / Electronic / R&B',
    location: 'Amsterdam / Internationaal',
    website: 'https://zheavenzy.com',
    signedArtistIds: [
      'jamal-drenthe',
      'askylon',
      'rowu',
      'youandi',
      'raka-vw',
      'ar',
      'le3',
      'noddy-north',
      'shawn-basterd',
      'heg',
      'andreea-comandaru',
      'lvl-bibi',
    ],
    followersCount: 52400,
    followingCount: 12,
    tracksCount: 25,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-12-15T00:00:00Z',
    socials: {
      instagram: 'zheavenzy',
      youtube: 'zheavenzyrecords',
      tiktok: 'zheavenzy',
      x: 'zheavenzy',
    },
  },
  {
    id: 'jamal-drenthe',
    email: 'js.drenthe@gmail.com',
    username: 'jamal-drenthe',
    displayName: 'Jamal Drenthe',
    bio: 'Artiest & Muziekproducent bij Zheavenzy. Oprichter van CloudiAudi. Bekend om vernieuwende trap producties, diepe 808s, futuristische melodieën en filmische instrumentalen.',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1400&h=450&fit=crop',
    role: 'admin',
    plan: 'artiest',
    verified: true,
    labelId: 'zheavenzy',
    labelName: 'Zheavenzy',
    genre: 'Trap / Hip-Hop / Electronic',
    location: 'Nederland',
    followersCount: 18500,
    followingCount: 64,
    tracksCount: 3,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-12-15T00:00:00Z',
    socials: {
      instagram: 'jamaldrenthe',
      youtube: 'jamaldrenthe',
      tiktok: 'jamaldrenthe',
      x: 'jamaldrenthe',
    },
  },
  {
    id: 'askylon',
    email: 'askylon@zheavenzy.com',
    username: 'askylon',
    displayName: 'Askylon',
    bio: 'Zheavenzy Artist. Pionier in Melodic Trap & Cyberwave soundscapes. Emotionele synths, zware basslines en futuristische storytelling.',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=1400&h=450&fit=crop',
    role: 'user',
    plan: 'artiest',
    verified: true,
    labelId: 'zheavenzy',
    labelName: 'Zheavenzy',
    genre: 'Melodic Trap / Cyberwave',
    location: 'Nederland',
    followersCount: 14200,
    followingCount: 45,
    tracksCount: 2,
    createdAt: '2024-02-10T10:00:00Z',
    updatedAt: '2024-12-10T14:00:00Z',
    socials: {
      instagram: 'askylon.music',
      youtube: 'askylonofficial',
      tiktok: 'askylon',
    },
  },
  {
    id: 'rowu',
    email: 'rowu@zheavenzy.com',
    username: 'rowu',
    displayName: 'Rowu',
    bio: 'Zheavenzy Artist. Rauwe straatpoëzie, onstuitbare energie en meedogenloze flows. Brengt pure realiteit en harde beats samen.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1400&h=450&fit=crop',
    role: 'user',
    plan: 'artiest',
    verified: true,
    labelId: 'zheavenzy',
    labelName: 'Zheavenzy',
    genre: 'Dutch Rap / Drill / Trap',
    location: 'Rotterdam',
    followersCount: 11800,
    followingCount: 38,
    tracksCount: 2,
    createdAt: '2024-03-01T12:00:00Z',
    updatedAt: '2024-12-05T09:00:00Z',
    socials: {
      instagram: 'rowu_official',
      tiktok: 'rowumusic',
    },
  },
  {
    id: 'youandi',
    email: 'youandi@zheavenzy.com',
    username: 'youandi',
    displayName: 'Youandi',
    bio: 'Zheavenzy Artist. Zwoele R&B vocalen, nachtelijke soul sferen en betoverende melodieën die onder je huid kruipen.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1400&h=450&fit=crop',
    role: 'user',
    plan: 'artiest',
    verified: true,
    labelId: 'zheavenzy',
    labelName: 'Zheavenzy',
    genre: 'R&B / Soul / Neo-Soul',
    location: 'Amsterdam',
    followersCount: 16900,
    followingCount: 52,
    tracksCount: 2,
    createdAt: '2024-03-15T10:00:00Z',
    updatedAt: '2024-12-08T15:00:00Z',
    socials: {
      instagram: 'youandi.sounds',
      youtube: 'youandiofficial',
      tiktok: 'youandi_vibes',
    },
  },
  {
    id: 'raka-vw',
    email: 'rakavw@zheavenzy.com',
    username: 'raka-vw',
    displayName: 'Raka VW',
    bio: 'Zheavenzy Artist. Trap anthems, snelle punchlines en high-octane energie. Representing de nieuwe golf van urban trap.',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1400&h=450&fit=crop',
    role: 'user',
    plan: 'artiest',
    verified: true,
    labelId: 'zheavenzy',
    labelName: 'Zheavenzy',
    genre: 'Trap / Street Rap',
    location: 'Den Haag',
    followersCount: 9400,
    followingCount: 29,
    tracksCount: 2,
    createdAt: '2024-04-01T14:00:00Z',
    updatedAt: '2024-12-01T11:00:00Z',
    socials: {
      instagram: 'raka_vw',
      tiktok: 'raka.vw',
    },
  },
  {
    id: 'ar',
    email: 'ar@zheavenzy.com',
    username: 'ar',
    displayName: 'AR',
    bio: 'Zheavenzy Artist. Scherpzinnige teksten, razor-sharp delivery en internationale club anthems met onmiskenbare groove.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1400&h=450&fit=crop',
    role: 'user',
    plan: 'artiest',
    verified: true,
    labelId: 'zheavenzy',
    labelName: 'Zheavenzy',
    genre: 'Hip-Hop / Club / Urban',
    location: 'Amsterdam',
    followersCount: 13100,
    followingCount: 41,
    tracksCount: 2,
    createdAt: '2024-04-15T09:00:00Z',
    updatedAt: '2024-12-07T16:00:00Z',
    socials: {
      instagram: 'ar.music',
      tiktok: 'ar_sound',
    },
  },
  {
    id: 'le3',
    email: 'le3@zheavenzy.com',
    username: 'le3',
    displayName: 'Le3',
    bio: 'Zheavenzy Artist. Melodische new wave, autotune pionier en atmosferische vibes die je meenemen naar een andere dimensie.',
    avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1400&h=450&fit=crop',
    role: 'user',
    plan: 'artiest',
    verified: true,
    labelId: 'zheavenzy',
    labelName: 'Zheavenzy',
    genre: 'New Wave / Melodic Rap / Cloud Rap',
    location: 'Utrecht',
    followersCount: 10500,
    followingCount: 36,
    tracksCount: 2,
    createdAt: '2024-05-01T15:00:00Z',
    updatedAt: '2024-12-09T18:00:00Z',
    socials: {
      instagram: 'le3_wav',
      tiktok: 'le3music',
    },
  },
  {
    id: 'noddy-north',
    email: 'noddynorth@zheavenzy.com',
    username: 'noddy-north',
    displayName: 'Noddy North',
    bio: 'Zheavenzy Artist. Noordelijke cadence gecombineerd met afrobeat en UK drill crossovers. Dansbaar, krachtig en meeslepend.',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1400&h=450&fit=crop',
    role: 'user',
    plan: 'artiest',
    verified: true,
    labelId: 'zheavenzy',
    labelName: 'Zheavenzy',
    genre: 'Afro-Fusion / UK Drill / Urban',
    location: 'Groningen',
    followersCount: 12300,
    followingCount: 48,
    tracksCount: 2,
    createdAt: '2024-05-15T11:00:00Z',
    updatedAt: '2024-12-11T13:00:00Z',
    socials: {
      instagram: 'noddy.north',
      youtube: 'noddynorth',
      tiktok: 'noddynorth',
    },
  },
  {
    id: 'shawn-basterd',
    email: 'shawnbasterd@zheavenzy.com',
    username: 'shawn-basterd',
    displayName: 'Shawn Basterd',
    bio: 'Zheavenzy Artist. Rebel van het label. Hardstyle trap, industrial basslines en ongefilterde lyrics vol adrenaline.',
    avatarUrl: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1400&h=450&fit=crop',
    role: 'user',
    plan: 'artiest',
    verified: true,
    labelId: 'zheavenzy',
    labelName: 'Zheavenzy',
    genre: 'Industrial Trap / Hardstyle / Rap',
    location: 'Eindhoven',
    followersCount: 8700,
    followingCount: 24,
    tracksCount: 2,
    createdAt: '2024-06-01T16:00:00Z',
    updatedAt: '2024-12-04T12:00:00Z',
    socials: {
      instagram: 'shawnbasterd',
      tiktok: 'shawn.basterd',
    },
  },
  {
    id: 'heg',
    email: 'heg@zheavenzy.com',
    username: 'heg',
    displayName: 'H.E.G. (High Educated Gangster)',
    bio: 'Zheavenzy Artist. High Educated Gangster. Filosofie meets street reality. Scherpe intellectuele lyrics op donkere boombap, trap en drill beats.',
    avatarUrl: 'https://images.unsplash.com/photo-1528892952291-009c663ce843?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=1400&h=450&fit=crop',
    role: 'user',
    plan: 'artiest',
    verified: true,
    labelId: 'zheavenzy',
    labelName: 'Zheavenzy',
    genre: 'Conscious Rap / Street Philosophy / Boombap',
    location: 'Amsterdam',
    followersCount: 15400,
    followingCount: 33,
    tracksCount: 2,
    createdAt: '2024-06-15T10:00:00Z',
    updatedAt: '2024-12-06T15:00:00Z',
    socials: {
      instagram: 'heg_official',
      youtube: 'heghigheducated',
      tiktok: 'heg_gangster',
    },
  },
  {
    id: 'andreea-comandaru',
    email: 'andreea@zheavenzy.com',
    username: 'andreea-comandaru',
    displayName: 'Andreea Comandaru',
    bio: 'Zheavenzy Artist. Betoverende vocalen, krachtige pop-anthems en akoestische storytelling. De vrouwelijke stem van het Zheavenzy label.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1400&h=450&fit=crop',
    role: 'user',
    plan: 'artiest',
    verified: true,
    labelId: 'zheavenzy',
    labelName: 'Zheavenzy',
    genre: 'Pop / Acoustic / Vocal R&B',
    location: 'Amsterdam',
    followersCount: 21300,
    followingCount: 71,
    tracksCount: 2,
    createdAt: '2024-07-01T12:00:00Z',
    updatedAt: '2024-12-12T17:00:00Z',
    socials: {
      instagram: 'andreea.comandaru',
      youtube: 'andreeacomandaru',
      tiktok: 'andreea_music',
    },
  },
  {
    id: 'lvl-bibi',
    email: 'lvlbibi@zheavenzy.com',
    username: 'lvl-bibi',
    displayName: 'LVL BiBi',
    bio: 'Zheavenzy Artist. Fierce female power, sensuele melodieën, hypnotiserende trap & urban flow. Met haar herkenbare sound en charismatische uitstraling tilt LVL BiBi de vrouwelijke energie in de scene naar een heel nieuw level.',
    avatarUrl: '/artists/lvl-bibi.jpg',
    bannerUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1400&h=450&fit=crop',
    role: 'user',
    plan: 'artiest',
    verified: false,
    verificationStatus: 'unverified',
    isClaimed: false,
    labelId: 'zheavenzy',
    labelName: 'Zheavenzy',
    genre: 'Melodic Urban / Trap Pop / R&B',
    location: 'Amsterdam / Nederland',
    followersCount: 16800,
    followingCount: 48,
    tracksCount: 2,
    createdAt: '2024-07-15T14:00:00Z',
    updatedAt: '2024-12-15T18:00:00Z',
    socials: {
      instagram: 'lvl.bibi',
      youtube: 'lvlbibi',
      tiktok: 'lvlbibi_official',
      x: 'lvlbibi',
    },
  },
  {
    id: '1',
    email: 'alex@example.com',
    username: 'alexchen',
    displayName: 'Alex Chen',
    bio: 'Electronic music producer | Sound designer | Creating sonic landscapes',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=1200&h=400&fit=crop',
    role: 'user',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-12-01T15:30:00Z',
    followersCount: 2450,
    followingCount: 180,
    tracksCount: 12,
  },
  {
    id: '2',
    email: 'sarah@example.com',
    username: 'sarahbeats',
    displayName: 'Sarah Beats',
    bio: 'Hip hop producer | Beat maker | Collab inquiries welcome',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1200&h=400&fit=crop',
    role: 'user',
    createdAt: '2024-02-20T14:00:00Z',
    updatedAt: '2024-11-28T09:15:00Z',
    followersCount: 3890,
    followingCount: 245,
    tracksCount: 28,
  },
  {
    id: '3',
    email: 'marcus@example.com',
    username: 'marcusjazz',
    displayName: 'Marcus Johnson',
    bio: 'Jazz pianist | Composer | Live performance recordings',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=1200&h=400&fit=crop',
    role: 'user',
    createdAt: '2024-03-10T08:30:00Z',
    updatedAt: '2024-12-05T11:20:00Z',
    followersCount: 1520,
    followingCount: 320,
    tracksCount: 15,
  },
  {
    id: '4',
    email: 'luna@example.com',
    username: 'lunamusic',
    displayName: 'Luna Reyes',
    bio: 'Indie artist | Singer-songwriter | Dreamy vibes only',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=1200&h=400&fit=crop',
    role: 'user',
    createdAt: '2024-04-05T16:45:00Z',
    updatedAt: '2024-12-10T14:00:00Z',
    followersCount: 5670,
    followingCount: 412,
    tracksCount: 22,
  },
  {
    id: '5',
    email: 'david@example.com',
    username: 'davidpodcasts',
    displayName: 'David Miller',
    bio: 'Podcast creator | Tech talks | Interviews with innovators',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=1200&h=400&fit=crop',
    role: 'user',
    createdAt: '2024-05-12T11:00:00Z',
    updatedAt: '2024-12-08T10:30:00Z',
    followersCount: 890,
    followingCount: 67,
    tracksCount: 45,
  },
  {
    id: '6',
    email: 'admin@cloudiaudi.com',
    username: 'admin',
    displayName: 'CloudiAudi Admin',
    bio: 'Platform administrator',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1200&h=400&fit=crop',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-12-15T00:00:00Z',
    followersCount: 0,
    followingCount: 0,
    tracksCount: 0,
  },
];

// Hydrate mockUsers with any updates persisted in localStorage
if (typeof window !== 'undefined') {
  try {
    const saved = localStorage.getItem('cloudiaudi_users');
    if (saved) {
      const parsed = JSON.parse(saved) as User[];
      for (const p of parsed) {
        const idx = mockUsers.findIndex((u) => u.id === p.id);
        if (idx !== -1) {
          mockUsers[idx] = { ...mockUsers[idx], ...p };
        } else {
          mockUsers.push(p);
        }
      }
    }
  } catch {
    // Ignore
  }
}

// Generate waveform data
const generateWaveform = (length: number = 100): number[] => {
  return Array.from({ length }, () => Math.random() * 0.8 + 0.2);
};

// Mock Tracks
export const mockTracks: Track[] = [
  {
    id: 'track_zheavenzy_cypher',
    userId: 'zheavenzy',
    userName: 'Zheavenzy',
    title: 'Zheavenzy Roster Cypher 2026 (All-Stars)',
    description: 'De officiële Zheavenzy Records anthem featuring Jamal Drenthe, Askylon, Rowu, Youandi, Raka VW, AR, Le3, Noddy North, Shawn Basterd, H.E.G., Andreea Comandaru en LVL BiBi.',
    genre: 'Hip Hop',
    tags: ['zheavenzy', 'cypher', 'allstars', 'label', 'hiphop', 'trap'],
    duration: 380,
    durationFormatted: '6:20',
    waveformData: generateWaveform(),
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=400&fit=crop',
    isPrivate: false,
    isExplicit: true,
    license: 'all-rights-reserved',
    playsCount: 54200,
    likesCount: 4210,
    repostsCount: 1850,
    commentsCount: 340,
    createdAt: '2024-12-15T12:00:00Z',
    updatedAt: '2024-12-15T12:00:00Z',
  },
  {
    id: 'track_lvlbibi_1',
    userId: 'lvl-bibi',
    userName: 'LVL BiBi',
    title: 'Next Level',
    description: 'Bouncy 808s, futuristische synths en verleidelijke trap pop flows door LVL BiBi.',
    genre: 'Urban',
    tags: ['urban', 'trappop', 'lvlbibi', 'zheavenzy', 'nextlevel'],
    duration: 195,
    durationFormatted: '3:15',
    waveformData: generateWaveform(),
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    coverUrl: '/artists/lvl-bibi.jpg',
    isPrivate: false,
    isExplicit: false,
    license: 'all-rights-reserved',
    playsCount: 34200,
    likesCount: 3120,
    repostsCount: 1140,
    commentsCount: 215,
    createdAt: '2024-12-14T14:00:00Z',
    updatedAt: '2024-12-14T14:00:00Z',
  },
  {
    id: 'track_lvlbibi_2',
    userId: 'lvl-bibi',
    userName: 'LVL BiBi',
    title: 'Midnight Desire',
    description: 'Sensuele late-night urban vibes en zwoele R&B vocalen over een diepe trap productie.',
    genre: 'R&B',
    tags: ['rnb', 'melodictrap', 'lvlbibi', 'midnightdesire', 'zheavenzy'],
    duration: 214,
    durationFormatted: '3:34',
    waveformData: generateWaveform(),
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
    coverUrl: '/artists/lvl-bibi.jpg',
    isPrivate: false,
    isExplicit: false,
    license: 'all-rights-reserved',
    playsCount: 26800,
    likesCount: 2410,
    repostsCount: 890,
    commentsCount: 162,
    createdAt: '2024-12-10T18:30:00Z',
    updatedAt: '2024-12-10T18:30:00Z',
  },
  {
    id: '1',
    userId: '1',
    title: 'Neon Dreams',
    description: 'A journey through the city at night. Synthwave vibes with modern production.',
    genre: 'Electronic',
    tags: ['synthwave', 'electronic', 'night', 'ambient'],
    duration: 245,
    durationFormatted: '4:05',
    waveformData: generateWaveform(),
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=400&fit=crop',
    isPrivate: false,
    isExplicit: false,
    license: 'cc-by',
    playsCount: 12540,
    likesCount: 892,
    repostsCount: 234,
    commentsCount: 45,
    createdAt: '2024-12-01T10:00:00Z',
    updatedAt: '2024-12-01T10:00:00Z',
  },
  {
    id: '2',
    userId: '2',
    title: 'Midnight Flow',
    description: 'Lofi hip hop beat for those late night study sessions.',
    genre: 'Hip Hop',
    tags: ['lofi', 'hiphop', 'chill', 'study'],
    duration: 183,
    durationFormatted: '3:03',
    waveformData: generateWaveform(),
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=400&h=400&fit=crop',
    isPrivate: false,
    isExplicit: false,
    license: 'cc-by-nc',
    playsCount: 8920,
    likesCount: 654,
    repostsCount: 178,
    commentsCount: 32,
    createdAt: '2024-11-28T15:30:00Z',
    updatedAt: '2024-11-28T15:30:00Z',
  },
  {
    id: '3',
    userId: '3',
    title: 'Piano Reflections',
    description: 'Solo piano piece recorded live in my studio.',
    genre: 'Jazz',
    tags: ['piano', 'jazz', 'solo', 'live'],
    duration: 312,
    durationFormatted: '5:12',
    waveformData: generateWaveform(),
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=400&fit=crop',
    isPrivate: false,
    isExplicit: false,
    license: 'all-rights-reserved',
    playsCount: 5670,
    likesCount: 423,
    repostsCount: 89,
    commentsCount: 28,
    createdAt: '2024-11-25T09:00:00Z',
    updatedAt: '2024-11-25T09:00:00Z',
  },
  {
    id: '4',
    userId: '4',
    title: 'Ocean Waves',
    description: 'Indie folk track inspired by coastal memories.',
    genre: 'Indie',
    tags: ['indie', 'folk', 'acoustic', 'ocean'],
    duration: 226,
    durationFormatted: '3:46',
    waveformData: generateWaveform(),
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=400&fit=crop',
    isPrivate: false,
    isExplicit: false,
    license: 'cc-by-sa',
    playsCount: 15230,
    likesCount: 1234,
    repostsCount: 456,
    commentsCount: 67,
    createdAt: '2024-11-20T14:00:00Z',
    updatedAt: '2024-11-20T14:00:00Z',
  },
  {
    id: '5',
    userId: '1',
    title: 'Cyber Punk',
    description: 'High energy electronic track for gaming and workouts.',
    genre: 'Electronic',
    tags: ['electronic', 'gaming', 'energy', 'dubstep'],
    duration: 198,
    durationFormatted: '3:18',
    waveformData: generateWaveform(),
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    isPrivate: false,
    isExplicit: true,
    license: 'cc-by',
    playsCount: 22100,
    likesCount: 1876,
    repostsCount: 678,
    commentsCount: 89,
    createdAt: '2024-11-15T11:00:00Z',
    updatedAt: '2024-11-15T11:00:00Z',
  },
  {
    id: '6',
    userId: '5',
    title: 'Tech Talk #42: AI Revolution',
    description: 'Discussing the latest developments in artificial intelligence.',
    genre: 'Podcast',
    tags: ['podcast', 'tech', 'ai', 'interview'],
    duration: 3240,
    durationFormatted: '54:00',
    waveformData: generateWaveform(),
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=400&fit=crop',
    isPrivate: false,
    isExplicit: false,
    license: 'all-rights-reserved',
    playsCount: 3450,
    likesCount: 234,
    repostsCount: 45,
    commentsCount: 23,
    createdAt: '2024-11-10T08:00:00Z',
    updatedAt: '2024-11-10T08:00:00Z',
  },
  {
    id: '7',
    userId: '2',
    title: 'Urban Nights',
    description: 'Trap beat with dark atmosphere.',
    genre: 'Hip Hop',
    tags: ['trap', 'hiphop', 'dark', 'beat'],
    duration: 165,
    durationFormatted: '2:45',
    waveformData: generateWaveform(),
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1496293455970-f8581aae0e3c?w=400&h=400&fit=crop',
    isPrivate: false,
    isExplicit: false,
    license: 'cc-by-nc',
    playsCount: 7890,
    likesCount: 567,
    repostsCount: 123,
    commentsCount: 34,
    createdAt: '2024-11-05T16:00:00Z',
    updatedAt: '2024-11-05T16:00:00Z',
  },
  {
    id: '8',
    userId: '4',
    title: 'Stargazing',
    description: 'Dreamy ambient track for relaxation.',
    genre: 'Ambient',
    tags: ['ambient', 'chill', 'sleep', 'relaxation'],
    duration: 420,
    durationFormatted: '7:00',
    waveformData: generateWaveform(),
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=400&fit=crop',
    isPrivate: false,
    isExplicit: false,
    license: 'public-domain',
    playsCount: 9870,
    likesCount: 789,
    repostsCount: 234,
    commentsCount: 56,
    createdAt: '2024-11-01T12:00:00Z',
    updatedAt: '2024-11-01T12:00:00Z',
  },
  {
    id: '9',
    userId: '3',
    title: 'Blue Note Session',
    description: 'Jazz quartet improvisation.',
    genre: 'Jazz',
    tags: ['jazz', 'quartet', 'improvisation', 'live'],
    duration: 456,
    durationFormatted: '7:36',
    waveformData: generateWaveform(),
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=400&h=400&fit=crop',
    isPrivate: false,
    isExplicit: false,
    license: 'all-rights-reserved',
    playsCount: 4320,
    likesCount: 345,
    repostsCount: 67,
    commentsCount: 19,
    createdAt: '2024-10-28T10:00:00Z',
    updatedAt: '2024-10-28T10:00:00Z',
  },
  {
    id: '10',
    userId: '1',
    title: 'Future Bass Drop',
    description: 'Experimental future bass track.',
    genre: 'Electronic',
    tags: ['futurebass', 'electronic', 'experimental', 'drop'],
    duration: 234,
    durationFormatted: '3:54',
    waveformData: generateWaveform(),
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    isPrivate: false,
    isExplicit: false,
    license: 'cc-by',
    playsCount: 15670,
    likesCount: 1234,
    repostsCount: 445,
    commentsCount: 78,
    createdAt: '2024-10-25T14:00:00Z',
    updatedAt: '2024-10-25T14:00:00Z',
  },
  {
    id: '11',
    userId: '2',
    title: 'Boom Bap Classic',
    description: 'Old school hip hop beat.',
    genre: 'Hip Hop',
    tags: ['boombap', 'oldschool', 'hiphop', 'classic'],
    duration: 192,
    durationFormatted: '3:12',
    waveformData: generateWaveform(),
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=400&h=400&fit=crop',
    isPrivate: false,
    isExplicit: false,
    license: 'cc-by-nc',
    playsCount: 6780,
    likesCount: 456,
    repostsCount: 89,
    commentsCount: 21,
    createdAt: '2024-10-20T09:00:00Z',
    updatedAt: '2024-10-20T09:00:00Z',
  },
  {
    id: '12',
    userId: '4',
    title: 'Summer Breeze',
    description: 'Upbeat indie pop track.',
    genre: 'Pop',
    tags: ['pop', 'indie', 'upbeat', 'summer'],
    duration: 201,
    durationFormatted: '3:21',
    waveformData: generateWaveform(),
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    isPrivate: false,
    isExplicit: false,
    license: 'cc-by-sa',
    playsCount: 18900,
    likesCount: 1567,
    repostsCount: 678,
    commentsCount: 92,
    createdAt: '2024-10-15T11:00:00Z',
    updatedAt: '2024-10-15T11:00:00Z',
  },
];

// Mock Playlists
export const mockPlaylists: Playlist[] = [
  {
    id: '1',
    userId: '1',
    title: 'My Favorites',
    description: 'Tracks I love to listen to',
    isPublic: true,
    coverUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=400&h=400&fit=crop',
    tracksCount: 24,
    createdAt: '2024-06-01T10:00:00Z',
    updatedAt: '2024-12-10T15:00:00Z',
  },
  {
    id: '2',
    userId: '2',
    title: 'Study Beats',
    description: 'Lofi and chill tracks for focusing',
    isPublic: true,
    coverUrl: 'https://images.unsplash.com/photo-1516280440614-6697288d5d38?w=400&h=400&fit=crop',
    tracksCount: 56,
    createdAt: '2024-07-15T14:00:00Z',
    updatedAt: '2024-12-08T09:00:00Z',
  },
  {
    id: '3',
    userId: '3',
    title: 'Jazz Collection',
    description: 'Best jazz tracks on the platform',
    isPublic: true,
    coverUrl: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=400&h=400&fit=crop',
    tracksCount: 32,
    createdAt: '2024-08-01T11:00:00Z',
    updatedAt: '2024-12-05T16:00:00Z',
  },
  {
    id: '4',
    userId: '4',
    title: 'Dreamy Vibes',
    description: 'Ambient and dreamy tracks',
    isPublic: true,
    coverUrl: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=400&fit=crop',
    tracksCount: 18,
    createdAt: '2024-09-01T08:00:00Z',
    updatedAt: '2024-12-01T12:00:00Z',
  },
];

// Mock Comments
export const mockComments: Comment[] = [
  {
    id: '1',
    userId: '2',
    trackId: '1',
    parentId: null,
    content: 'Amazing track! Love the synthwave vibes.',
    likesCount: 12,
    createdAt: '2024-12-02T10:00:00Z',
  },
  {
    id: '2',
    userId: '3',
    trackId: '1',
    parentId: null,
    content: 'The production quality is incredible!',
    likesCount: 8,
    createdAt: '2024-12-02T14:00:00Z',
  },
  {
    id: '3',
    userId: '4',
    trackId: '2',
    parentId: null,
    content: 'Perfect for studying, thanks!',
    likesCount: 15,
    createdAt: '2024-11-29T09:00:00Z',
  },
  {
    id: '4',
    userId: '1',
    trackId: '3',
    parentId: null,
    content: 'Beautiful piano playing, Marcus!',
    likesCount: 6,
    createdAt: '2024-11-26T11:00:00Z',
  },
];

// Mock Genres
export const mockGenres: Genre[] = [
  {
    id: '1',
    name: 'Electronic',
    slug: 'electronic',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    tracksCount: 3450,
  },
  {
    id: '2',
    name: 'Hip Hop',
    slug: 'hip-hop',
    coverUrl: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=400&h=400&fit=crop',
    tracksCount: 2890,
  },
  {
    id: '3',
    name: 'Rock',
    slug: 'rock',
    coverUrl: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=400&h=400&fit=crop',
    tracksCount: 2100,
  },
  {
    id: '4',
    name: 'Pop',
    slug: 'pop',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=400&fit=crop',
    tracksCount: 4200,
  },
  {
    id: '5',
    name: 'Jazz',
    slug: 'jazz',
    coverUrl: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=400&h=400&fit=crop',
    tracksCount: 980,
  },
  {
    id: '6',
    name: 'Classical',
    slug: 'classical',
    coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop',
    tracksCount: 650,
  },
  {
    id: '7',
    name: 'Podcasts',
    slug: 'podcasts',
    coverUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&h=400&fit=crop',
    tracksCount: 1200,
  },
  {
    id: '8',
    name: 'Ambient',
    slug: 'ambient',
    coverUrl: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=400&fit=crop',
    tracksCount: 780,
  },
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: '1',
    userId: '1',
    type: 'like',
    actorId: '2',
    trackId: '1',
    read: false,
    createdAt: '2024-12-15T10:00:00Z',
  },
  {
    id: '2',
    userId: '1',
    type: 'follow',
    actorId: '3',
    read: false,
    createdAt: '2024-12-14T15:00:00Z',
  },
  {
    id: '3',
    userId: '1',
    type: 'comment',
    actorId: '4',
    trackId: '1',
    read: true,
    createdAt: '2024-12-13T09:00:00Z',
  },
];

// Helper function to get user by ID, username or alias
export const getUserById = (id: string): User | undefined => {
  if (!id) return undefined;
  const normalized = id.toLowerCase().trim();
  if (normalized === 'admin_jamal' || normalized === 'js_drenthe' || normalized === 'jamaldrenthe') {
    return mockUsers.find(u => u.id === 'jamal-drenthe' || u.username === 'jamal-drenthe');
  }
  if (normalized === 'h.e.g.' || normalized === 'h-e-g' || normalized === 'high-educated-gangster') {
    return mockUsers.find(u => u.id === 'heg' || u.username === 'heg');
  }
  if (normalized === 'rakavw' || normalized === 'raka_vw') {
    return mockUsers.find(u => u.id === 'raka-vw' || u.username === 'raka-vw');
  }
  if (normalized === 'shawnbasterd' || normalized === 'shawn_basterd') {
    return mockUsers.find(u => u.id === 'shawn-basterd' || u.username === 'shawn-basterd');
  }
  if (normalized === 'noddynorth' || normalized === 'noddy_north') {
    return mockUsers.find(u => u.id === 'noddy-north' || u.username === 'noddy-north');
  }
  if (normalized === 'andreeacomandaru' || normalized === 'andreea_comandaru') {
    return mockUsers.find(u => u.id === 'andreea-comandaru' || u.username === 'andreea-comandaru');
  }
  if (normalized === 'lvlbibi' || normalized === 'lvl-bibi' || normalized === 'lvl_bibi' || normalized === 'bibi') {
    return mockUsers.find(u => u.id === 'lvl-bibi' || u.username === 'lvl-bibi');
  }
  return mockUsers.find(
    user =>
      user.id.toLowerCase() === normalized ||
      user.username.toLowerCase() === normalized
  );
};

// Helper function to update a user in mockUsers and persist to localStorage
export const updateMockUser = (userId: string, updates: Partial<User>): User | undefined => {
  if (!userId) return undefined;
  const normalized = userId.toLowerCase().trim();
  const index = mockUsers.findIndex(
    u => u.id.toLowerCase() === normalized || u.username.toLowerCase() === normalized
  );
  if (index === -1) return undefined;

  const current = mockUsers[index];
  const updated: User = {
    ...current,
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  mockUsers[index] = updated;

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('cloudiaudi_users', JSON.stringify(mockUsers));
      window.dispatchEvent(new CustomEvent('cloudiaudi:users_updated', { detail: updated }));
    } catch (e) {
      console.warn('Could not persist users to localStorage:', e);
    }
  }
  return updated;
};

// Helper function to get all users
export const getAllUsers = (): User[] => {
  return [...mockUsers];
};

// Helper function to delete user in mockUsers and persist
export const deleteMockUser = (userId: string): boolean => {
  if (!userId) return false;
  const normalized = userId.toLowerCase().trim();
  const index = mockUsers.findIndex(
    u => u.id.toLowerCase() === normalized || u.username.toLowerCase() === normalized
  );
  if (index === -1) return false;
  mockUsers.splice(index, 1);
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('cloudiaudi_users', JSON.stringify(mockUsers));
      window.dispatchEvent(new CustomEvent('cloudiaudi:users_updated'));
    } catch (e) {
      console.warn('Could not persist users after delete:', e);
    }
  }
  return true;
};

// Mock ID & Passport verification requests
export const mockVerificationRequests: VerificationRequest[] = [
  {
    id: 'verif_1',
    userId: 'lvl-bibi',
    userEmail: 'bibi.music@example.com',
    userName: 'LVL BiBi',
    userAvatar: '/artists/lvl-bibi.jpg',
    artistId: 'lvl-bibi',
    artistName: 'LVL BiBi',
    legalName: 'Bibi van der Zee',
    docType: 'paspoort',
    docNumber: 'NX829104',
    docUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&h=500&fit=crop',
    selfieUrl: '/artists/lvl-bibi.jpg',
    proofUrl: 'https://instagram.com/lvl.bibi',
    notes: 'Officiële artiest van Zheavenzy Records. Verzoek tot account verificatie en claimen van het artiestenprofiel met officieel Nederlands paspoort.',
    status: 'pending',
    submittedAt: '2026-10-12T08:00:00Z',
  },
  {
    id: 'verif_2',
    userId: '4',
    userEmail: 'luna@example.com',
    userName: 'Luna Reyes',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    legalName: 'Luna Isabella Reyes',
    docType: 'id_kaart',
    docNumber: 'ID-8492019',
    docUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=500&fit=crop',
    selfieUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    proofUrl: 'https://spotify.com/artist/lunareyes',
    notes: 'Indie artiest verificatieaanvraag met officiële identiteitskaart.',
    status: 'pending',
    submittedAt: '2026-10-11T14:30:00Z',
  },
];

// Helper to get verification requests from localStorage
export const getVerificationRequests = (): VerificationRequest[] => {
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem('cloudiaudi_verifications');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
  }
  return [...mockVerificationRequests];
};

// Helper to save or update verification request
export const saveVerificationRequest = (req: VerificationRequest): void => {
  const current = getVerificationRequests();
  const existingIdx = current.findIndex(r => r.id === req.id);
  let updatedList: VerificationRequest[];
  if (existingIdx !== -1) {
    updatedList = [...current];
    updatedList[existingIdx] = req;
  } else {
    updatedList = [req, ...current];
  }
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('cloudiaudi_verifications', JSON.stringify(updatedList));
      window.dispatchEvent(new CustomEvent('cloudiaudi:verifications_updated', { detail: updatedList }));
    } catch (e) {
      console.warn('Could not save verification request:', e);
    }
  }
};

// Helper to review verification request
export const updateVerificationRequest = (
  id: string,
  updates: Partial<VerificationRequest>
): VerificationRequest | undefined => {
  const current = getVerificationRequests();
  const idx = current.findIndex(r => r.id === id);
  if (idx === -1) return undefined;
  const updated: VerificationRequest = {
    ...current[idx],
    ...updates,
    reviewedAt: new Date().toISOString(),
  };
  current[idx] = updated;
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('cloudiaudi_verifications', JSON.stringify(current));
      window.dispatchEvent(new CustomEvent('cloudiaudi:verifications_updated', { detail: current }));
    } catch (e) {
      console.warn('Could not update verification request:', e);
    }
  }
  return updated;
};

// Helper function to get all artists signed to a label
export const getArtistsByLabel = (labelId: string = 'zheavenzy'): User[] => {
  return mockUsers.filter(u => u.labelId === labelId || u.labelName?.toLowerCase() === labelId.toLowerCase());
};

// Helper function to get all label releases
export const getTracksByLabel = (labelId: string = 'zheavenzy'): Track[] => {
  const labelArtists = getArtistsByLabel(labelId);
  const artistIds = new Set([labelId, ...labelArtists.map(a => a.id)]);
  return mockTracks.filter(t => artistIds.has(t.userId));
};

// Helper function to get track by ID
export const getTrackById = (id: string): Track | undefined => {
  return mockTracks.find(track => track.id === id);
};

// Helper function to get tracks by user ID
export const getTracksByUserId = (userId: string): Track[] => {
  return mockTracks.filter(track => track.userId === userId);
};

// Helper function to get tracks by genre
export const getTracksByGenre = (genre: string): Track[] => {
  return mockTracks.filter(track => track.genre.toLowerCase() === genre.toLowerCase());
};

// Helper function to search tracks
export const searchTracks = (query: string): Track[] => {
  const lowerQuery = query.toLowerCase();
  return mockTracks.filter(track =>
    track.title.toLowerCase().includes(lowerQuery) ||
    track.description.toLowerCase().includes(lowerQuery) ||
    track.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};

// Helper function to get trending tracks
export const getTrendingTracks = (limit: number = 8): Track[] => {
  return [...mockTracks]
    .sort((a, b) => b.playsCount - a.playsCount)
    .slice(0, limit);
};

// Helper function to get new tracks
export const getNewTracks = (limit: number = 8): Track[] => {
  return [...mockTracks]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
};

// Helper function to get latest tracks by followed creator IDs
export const getTracksByFollowingIds = (followingIds: string[]): Track[] => {
  if (!followingIds || followingIds.length === 0) return [];
  return mockTracks
    .filter(track => followingIds.includes(track.userId))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};
