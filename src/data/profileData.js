const baseUrl = import.meta.env.BASE_URL
const asset = (path) => `${baseUrl}${path.replace(/^\//, '')}`

export const profileData = {
  name: 'Rakshitha',
  tagline: 'Young Competitive Compound Archer',
  age: 9,
  state: 'Tamil Nadu, India',
  discipline: 'Compound Archery',
  heroImage: asset('/gallery/image-14.jpg'),
  profileCollage: [
    asset('/gallery/image-14.jpg'),
    asset('/tournament/tournament-09.jpg'),
    asset('/tournament/tournament-12.jpg'),
    asset('/tournament/tournament-16.jpg'),
  ],
  athleteOverview:
    'A highly dedicated and accomplished young compound archer from Tamil Nadu, demonstrating exceptional performance and consistency from the age of 7.',
  careerSummary:
    'The athlete has steadily progressed through district, state, and national tournaments, including competing in higher age categories such as Sub-Junior, Junior, and Senior divisions.',
  achievements: {
    2026: [
      {
        event: '19th Tamil Nadu State U-10 Archery Championship',
        result: 'First Place',
        medal: 'gold',
      },
      {
        event: '4th NTPC Cherukuri Lenin Volga Memorial (National)',
        result: 'First Place (Qualification & Elimination)',
        medal: 'gold',
      },
      {
        event: '2nd NTPC Cherukuri Lenin Volga Memorial (National)',
        result: 'Participation',
      },
      {
        event: '19th Tamil Nadu State U-13 Archery Championship',
        result: 'Participation',
      },
    ],
    2025: [
      {
        event: '18th Tamil Nadu State Archery Championship',
        result: 'First (Qualification), Second (Elimination)',
        medal: 'gold-silver',
      },
      {
        event: '18th Tamil Nadu State Indoor Archery Championship',
        result: 'Participation',
      },
      {
        event: '18th Tamil Nadu State Senior Archery Championship',
        result: 'Participation',
      },
      {
        event: '18th Tamil Nadu State Sub-Junior Championship',
        result: 'Participation',
      },
      {
        event: '18th Tamil Nadu State Junior Championship',
        result: 'Participation',
      },
      {
        event: '6th NTPC Cherukuri Lenin Volga Memorial',
        result: 'Third Place',
        medal: 'bronze',
      },
      {
        event: '1st NTPC Cherukuri Lenin Volga Memorial',
        result: 'Participation',
      },
    ],
    2024: [
      {
        event: '17th Tamil Nadu State Archery Championship',
        result: 'Second Place',
        medal: 'silver',
      },
      {
        event: '16th Tamil Nadu State Archery Championship',
        result: '6th Rank',
      },
      {
        event: '16th Tamil Nadu State Indoor Archery Championship',
        result: 'Participation',
      },
    ],
  },
  performanceHighlights: [
    'Multiple state-level podium finishes',
    'National-level medalist',
    'Competed above age categories',
    'Strong performance in qualification and elimination rounds',
  ],
  strengths: [
    'Strong technical foundation',
    'High composure',
    'Rapid progression',
    'Consistent performance',
  ],
  sponsorshipNeeds: [
    'Coaching and training',
    'Equipment',
    'Travel and accommodation',
    'Tournament fees',
  ],
  objective:
    'To represent state and country at national and international levels and achieve elite performance.',
  contact: {
    email: 'mahesyoga0810@gmail.com',
    phone: '+918056437744',
  },
  videos: [
    {
      src: asset('/videos/practice-01.mp4'),
      poster: asset('/gallery/image-14.jpg'),
      title: 'Practice Session 1',
    },
    {
      src: asset('/videos/practice-02.mp4'),
      poster: asset('/gallery/image-16.jpg'),
      title: 'Practice Session 2',
    },
    {
      src: asset('/videos/practice-03.mp4'),
      poster: asset('/gallery/image-14.jpg'),
      title: 'Practice Session 3',
    },
    {
      src: asset('/videos/practice-04.mp4'),
      poster: asset('/gallery/image-16.jpg'),
      title: 'Practice Session 4',
    },
    {
      src: asset('/videos/practice-05.mp4'),
      poster: asset('/gallery/image-14.jpg'),
      title: 'Tournament Clip 1',
    },
  ],
  gallery: [
    ...Array.from({ length: 16 }, (_, index) => ({
      src: asset(`/gallery/image-${String(index + 1).padStart(2, '0')}.jpg`),
      title: `Athlete Moment ${index + 1}`,
      type: index < 13 ? 'Certificate' : 'Photo',
    })),
    ...Array.from({ length: 18 }, (_, index) => ({
      src: asset(`/tournament/tournament-${String(index + 1).padStart(2, '0')}.jpg`),
      title: `Tournament Photo ${index + 1}`,
      type: 'Tournament',
    })),
  ],
}
