import type { IAnnounce } from './interfaces/IAnnounce';
import type { ICalItem } from './interfaces/ICalItem';
import type { IChatData } from './interfaces/IChat';
import type { ICourseData } from './interfaces/ICourseData';
import type { IComment, IPost } from './interfaces/IPost';

export const USER = {
  name: 'Edgar Jay M. Navales',
  pfpURL: 'https://api.dicebear.com/10.x/pixelbot/svg?tags=animation&rotate=-15&scale=0.7&seed=Edgar Jay M. Navales',
  bannerURL: '/oyasumi.png',
  desc: '4-BSBio pero ang naenrollan kay bsds </3\nhe/him',
  uni: 'NPU - Southern Mindanao',
  program: 'BS in Biology',
};

export const UNI_LOGO = '/npusm.svg';
export const UNI_NAME = 'NPU - Southern Mindanao';
export const CHATS: IChatData = {
  'Zedrich Paraluman': [
    {
      chatText: 'Hello',
      isSender: true,
      sent: new Date(2026, 7, 7, 0, 0),
    },
    {
      chatText: 'Pagmata na dol',
      isSender: true,
      sent: new Date(2026, 7, 7, 0, 1),
    },
    {
      chatText: 'dile ko',
      isSender: false,
      sent: new Date(2027, 7, 7, 7, 7),
    },
  ],
  'Akoi D. Makausad': [
    {
      chatText:
        'hi mkns, Consequatur voluptas libero aliquid autem neque quis illo. Ut est nam fugiat. Rerum omnis architecto nesciunt placeat aut quia. Voluptatibus repudiandae aperiam consequuntur illum nostrum eligendi architecto similique. Minima expedita voluptatibus sit. Consectetur dolor voluptas porro at aspernatur officia. Quia sunt ea quisquam sint pariatur tempora nihil id. Est aut qui repellat doloremque. Iste nihil ut non repellat aut libero cupiditate. Blanditiis dolorem nostrum non ducimus cum ab placeat. Vero et aut quo enim enim assumenda qui consequatur. Recusandae tenetur autem dolorem aliquid error et. Beatae et sint autem tempore. Est sequi illum non sed cumque quia. Libero illum natus cupiditate aut sint. Provident similique possimus debitis. Voluptatem pariatur hic enim sed voluptatum vitae et. Unde consequatur dolore et rem aut et. A consequuntur repellendus magni. Rerum nemo nisi dolorum. Natus dolores aut cumque veritatis repudiandae. Eos magnam corporis suscipit neque sunt aut iste. Veniam necessitatibus eligendi accusantium quaerat aliquam cupiditate. Dolorem pariatur explicabo ipsam sit fugit iste. Sed explicabo quo in expedita. Dignissimos et iusto laboriosam tempora. Aliquam rerum officia at neque et eos eos. Animi natus non quia quis vero. Ad omnis non veniam aperiam iure voluptatem tenetur. Quis consequuntur asperiores nostrum ab accusamus alias reprehenderit est. Cupiditate id delectus quis quas cum. Eaque esse doloribus quae veritatis aspernatur. Odio minus natus ea itaque eveniet. Error aliquam iste est et vel. Provident architecto in cumque exercitationem fugiat asperiores. At qui rem ea eius voluptas eligendi molestias debitis. Cum culpa quis quia quia deserunt quia. Nemo et ut omnis. Quis velit sequi porro et saepe facilis non. Necessitatibus quis non velit velit cupiditate sunt. Eos et laborum velit minima hic. Expedita voluptatibus rerum quia alias a ut. Odio tempore incidunt dolore aut ea suscipit dolorem aut. Sit repellat sunt eum illo et placeat. Vitae architecto ipsum accusamus voluptatem similique culpa. ',
      isSender: true,
      sent: new Date(),
    },
    {
      chatText: "ako'y isang sirena",
      isSender: false,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  'Edgar Jay M. Navales': [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
    {
      chatText: 'WOW',
      isSender: false,
      sent: new Date(2087, 0, 0),
    },
  ],
  'Samm Briones': [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  'Eric Malaya': [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  Nix: [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  Omori: [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  something: [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  'something similar': [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  'maayong bonethug': [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  Sunny: [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  'Amiel Sol': [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  'Cup of Joe': [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  'May joke ako': [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  'Cup of Joke': [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  'juan karlos': [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  TONEEJAY: [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  'syd hartha': [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  Munimuni: [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  Chrstn: [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  fitterkarma: [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
  AAAAAA: [
    {
      chatText: ':)',
      isSender: true,
      sent: _generateRandomDate(),
    },
    {
      chatText: ':(',
      isSender: false,
      sent: _generateRandomDate(),
    },
  ],
};

export const POSTS: IPost[] = [
  {
    id: self.crypto.randomUUID(),
    sender: _getRandomName(),
    postContent:
      "I wish I never met you \n \
    You are the worst thing that I'm still \n \
    Keeping tabs on for some stupid reason \n \
    You were just being nice \n \
    Now, I fully believe you're out there somewhere also \n \
    Keepin' tabs on how I might be feeling \n \
    For some stupid reason \n \
    I keep on believing \n \
    You care and you're reeling too \n \
    I don't even know you",
    created: new Date(2026, 7, 15, 12, 2),
    likes: _randRange(0, 99),
    comments: _getQuoteUnquoteRealComments(_randRange(0, 99)),
  },
  {
    id: self.crypto.randomUUID(),
    sender: _getRandomName(),
    postContent: '🤮🤮🤮🤮🤮🤮🤮🤮🤮🤮🤮🤮🤮🤮🤮🤮🤮🤮🤮🤮🤮🤮🤮🤮🤮',
    created: _generateRandomDate(),
    likes: _randRange(0, 99),
    comments: _getQuoteUnquoteRealComments(_randRange(0, 99)),
  },
  {
    id: self.crypto.randomUUID(),
    sender: _getRandomName(),
    postContent: 'Hi po! Is Zedrich Paraluman from 4-BSSecret single?????',
    created: _generateRandomDate(),
    likes: _randRange(0, 99),
    comments: _getQuoteUnquoteRealComments(_randRange(0, 99)),
  },
  {
    id: self.crypto.randomUUID(),
    sender: _getRandomName(),
    postContent: 'KALIBANGON KOOOOOOO TABANG',
    created: _generateRandomDate(),
    likes: _randRange(0, 99),
    comments: _getQuoteUnquoteRealComments(_randRange(0, 99)),
  },
  {
    id: self.crypto.randomUUID(),
    sender: USER.name,
    postContent: 'aynag enroll msu guys',
    created: _generateRandomDate(),
    likes: _randRange(0, 99),
    comments: _getQuoteUnquoteRealComments(_randRange(0, 99)),
  },
  {
    id: self.crypto.randomUUID(),
    sender: _getRandomName(),
    postContent: 'hi guys',
    created: _generateRandomDate(),
    likes: _randRange(0, 99),
    comments: _getQuoteUnquoteRealComments(_randRange(0, 99)),
  },
];
export const CALITEMS: ICalItem[] = [
  {
    date: _generateRandomDate(),
    name: 'Yeah 2',
    details: 'Something something something',
    tags: [],
  },
  {
    date: new Date(2026, 10, 13, 18, 30),
    name: 'End of the World',
    details: 'pero atlis naay dost',
    tags: ['No way'],
  },
  {
    date: _generateRandomDate(),
    name: 'Yeah 1',
    details: 'Something something something',
    tags: ['No way', 'Yehey'],
  },
  {
    date: new Date(2026, 11, 11, 9, 30),
    name: '😭',
    details: 'Something something something',
    tags: ['NPU-SM', 'Yehey'],
    from: 'DS 19',
  },
  {
    date: new Date(2020, 11, 26, 9, 30),
    name: 'Beginning of End',
    details: 'Something something something',
    tags: ['NPU-SM', 'Yehey'],
    from: 'PHYS 20',
  },
  {
    date: new Date(2026, 11, 26, 9, 30),
    name: 'End of Beginning',
    details:
      "Don't you notice how - I get quiet when there's no one else~ around. Me and You and Awkward Silence -- don't you dare look at me that way... I don't need reminders of how you don't feel the same...",
    tags: ['NPU-SM'],
    from: 'PHYS 20',
  },
];

export const COURSES: ICourseData[] = [
  {
    name: 'DS 19',
    prof: {
      profName: _getRandomName(),
      role: 'hahaha sikret po',
      rating: 2.5,
      reviews: ['mkns'],
      schedule: 'W-F | 11:00 PM - 4:00 AM',
    },
    description:
      'guys gasakit na gid akong likod unsaon man nako ni kaso ang importante kay dile mo komsay scolio > baho',
    resources: [
      {
        title: 'Ano po meaning ng NGL',
        description:
          "Let me explain something. Ang NGL ay ang mga taong pumupunta sa langit. For example: Angel Locsin, Angel's Burger, mga ganon!!",
        link: 'https://www.inquirer.net/496650/live-updates-miss-universe-2026/',
      },
      {
        title: 'Aray mo good luck nalang',
        description: 'hi guys',
      },
      {
        title: 'Ano po meaning ng NGL',
        description:
          "Yun ung pupunta po sa langit, ung mga angel kumbaga sa inglis. Example kay Angel Locsin, Angel's Burger",
        link: 'https://www.inquirer.net/496650/live-updates-miss-universe-2026/',
      },
      {
        title: 'Aray mo good luck nalang',
        description: 'hi guys',
      },
      {
        title: 'Ano po meaning ng NGL',
        description:
          "Yun ung pupunta po sa langit, ung mga angel kumbaga sa inglis. Example kay Angel Locsin, Angel's Burger",
        link: 'https://www.inquirer.net/496650/live-updates-miss-universe-2026/',
      },
      {
        title: 'Aray mo good luck nalang',
        description: 'hi guys',
      },
      {
        title: 'Ano po meaning ng NGL',
        description:
          "Yun ung pupunta po sa langit, ung mga angel kumbaga sa inglis. Example kay Angel Locsin, Angel's Burger",
        link: 'https://www.inquirer.net/496650/live-updates-miss-universe-2026/',
      },
      {
        title: 'Aray mo good luck nalang',
        description: 'hi guys',
      },
      {
        title: 'Ano po meaning ng NGL',
        description:
          "Yun ung pupunta po sa langit, ung mga angel kumbaga sa inglis. Example kay Angel Locsin, Angel's Burger",
        link: 'https://www.inquirer.net/496650/live-updates-miss-universe-2026/',
      },
      {
        title: 'Aray mo good luck nalang',
        description: 'hi guys',
      },
    ],
  },
  {
    name: 'AMAT 152',
    prof: {
      profName: _getRandomName(),
      rating: 5,
      reviews: [],
      schedule: 'M-F | 8:00 AM - 3:00 AM',
    },
    description: '>:(',
    resources: [],
  },
  {
    name: 'PHYS 20',
    prof: {
      profName: 'Algem Cris Crusis',
      role: 'Physics Professor @ College of Engineering',
      description: 'idjsaoijdsand asd jasid jsai odfva  ag df gds g fds g fds g dfg ds fg fds f ad asdsad sa ',
      rating: 5,
      reviews: [
        'Lingaw ni sha na prof guys',
        'Hi po how do i rate a prof',
        'guys singko ko pero okay lang naa man si crushie cakes diri',
        'I love physics kaau',
        'Pero kabalo mo kung kinsa ang akong mas love?',
        '[Review Deleted]',
      ],
      schedule: 'M-F | 8:00 AM - 3:00 AM',
    },
    description:
      'Someething something something lingaw ang physics guys Am I Right? pabayaa ra grades kay ang importante kay kabalo mo sa tension ng T1',
    resources: [
      {
        title: 'Study Tool for Physics',
        description: 'Use this as your guide for this weeks lecture.',
        link: 'https://recall-flashcards.vercel.app/',
      },
      {
        title: 'Guys nag-relapse ko',
        description: 'aynag uli gensan',
        link: 'https://www.youtube.com/watch?v=elKTrXcqsFc',
      },
    ],
  },
];
export const ANNOUNCEMENTS: IAnnounce[] = [
  {
    from: 'NPU - Southern Mindanao',
    text: "I can't lie, it feels nice that you're calling \n \
      You sound sad and alone, and you're stalling \n \
      And for once, I don't care about what you want \n \
      As long as we keep talking(As long as we're talking) \n \
      I mean, you gotta admit the history's kind of unmatched \n \
      Asian Calvinism, we made it out of that Well, whether we're free of will or predestined \n \
      Clearly, I've not learned my lesson even now \n \
      Hope He doesn't strike me down(Strike me down)",
    date: new Date(2026, 7, 7, 8, 7),
  },
  {
    from: 'NPU-SM Registrar',
    text: "REGISTRATION REMINDER\n \
      On the sepcified date, kindly sumbit/comply with the given requirements\n \
      \n \
      NATIONAL PHILIPPINE UNIVERSITY UNDERGRADUATE PROGRAM (except for students under the College of Nursing)\n \
      1st Years: Forms 1 through 137, Certificate of Good and Bad Morals, True Copy of SHS Grades, False Original of JHS Grades, 2 Valid IDs (movie ticket), College of Engineering na uyab\n \
      2nd, 3rd, 4th, 5th, and 6th Years: Wala na kay goods namo yehey :)\n \
      7th Year: Usad na, Carson\n \
      \n \
      NATIONAL PHILIPPINE UNIVERSITY SCHOOL OF MEDICINE AND COLLEGE OF NURSING\n \
      All Students: Hilot, Notarized Affidavit of Pramis Dili Jud ko mo post sa Freedom Wall, Certified True Copy of Blood Sacrifice\n \
      \n \
      NATIONAL PHILIPPINE UNIVERSITY GRADUATE PROGRAM\n \
      All Students: Please pass your theses on my desk within this hour, you're welcome.\n \
      \n \
      NPU-SM INTEGRATED SENIOR HIGH AND JUNIOR PROGRAM\n \
      Junior High: Affidavit of Memory Loss\n \
      Grade 11: Certified Bonafide Affidavit of Declaration of War Against Grade 12\n \
      Grade 12: 1 Student Sacrifice to BS Computer Science (please free me from this hell), Certifide Bonafied Copy of Declaration of War Against Grade 11, Isang Section Hilig sa Scatter, Isang STEM section na mala-HUMSS, Isang section na over na sa study first gagi kasabot na ko\n \
      \n \
      Fleas comply with the requirements on or before the specified date: ang araw na macrushback ko </3",
    date: _generateRandomDate(),
    media: [
      'https://t2.genius.com/unsafe/1024x1024/https%3A%2F%2Fimages.genius.com%2F9a860641d4841b34b0ada211d649f66b.1000x1000x1.png',
    ],
  },
];
// placeholder funcsz
export function _getRandomName(): string {
  const _NAMES: string[] = [
    'Edgar Jay M. Navales',
    'Zedrich Paraluman',
    'Eric Malaya',
    'Samm Briones',
    'Kors Otoño',
    'Nix',
    'Carson Gerolia',
    'Emmett Jasper Garcia',
    'Finnegan Elias Jones Dela Cruz',
    'Francesca Anissa Solomon',
    'Carmen Jade P. Decatoria',
    'fitterkarma',
    'Munimuni',
    'Cup of Joe',
    'shirebound',
    'syd hartha',
    'Tothapi',
    'Dilaw',
    'Eraserheads',
    'Magiliw Street',
    "Any Name's Okay",
    'Janine',
    'juan karlos',
    'Zild (ung sa ivos guys)',
    'Jan Roberts',
    'SunKissed Lola',
    'Lola Amour',
    'Yaelokre',
    'Adie',
    'SHANNi',
    'geiko',
    'Oh! Caraga',
    'Chrstn',
  ];
  return _NAMES[Math.round(Math.random() * _NAMES.length)];
}
export function _getQuoteUnquoteRealComments(amount: number): IComment[] {
  const comments: IComment[] = [];
  for (let i = 0; i < amount; i++) {
    comments.push({
      sender: _getRandomName(),
      text: 'Hi I am a real comment totally real not just generated AYG TANAW SA DATE',
      created: _generateRandomDate(),
    });
  }
  return comments;
}
function _randRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min) + min);
}
function _generateRandomDate(): Date {
  const from = new Date(2007, 7, 7);
  const to = new Date();
  return new Date(from.getTime() + Math.random() * (to.getTime() - from.getTime()));
}
const pSubscribers: (() => void)[] = [];
const cSubscribers: (() => void)[] = [];
export async function _addPost(
  postText: string,
  sender: string,
  postBlobs: Blob[],
  likes?: number,
  comments?: IComment[],
): Promise<void> {
  const id = self.crypto.randomUUID();
  await Promise.all(
    postBlobs.map(async (q, i) => await _storeBlob(q, id + '-' + i))
  );
  POSTS.push({
    id: id,
    sender: sender,
    postContent: postText,
    postMedia: postBlobs.map((q, i) => {
      const name = id + '-' + i;
      return name;
    }),
    likes: likes ?? 0,
    comments: comments ?? [],
    created: new Date(),
  });
  localStorage.setItem('posts', JSON.stringify(POSTS));
  pSubscribers.forEach((e) => {
    e();
  });
}
export function _removePost(post: IPost): void {
  POSTS.splice(0, POSTS.length, ...POSTS.filter((e) => e.id !== post.id));
  localStorage.setItem('posts', JSON.stringify(POSTS));
  pSubscribers.forEach((e) => {
    e();
  });
}

export function _togglePostLike(post: IPost): void {
  if (!POSTS.includes(post)) return;
  const isLiked: boolean = post.isLiked ?? false;
  POSTS.find((e) => e.id === post.id)!.isLiked = !isLiked;
  POSTS.find((e) => e.id === post.id)!.likes += !isLiked ? 1 : -1;
  localStorage.setItem('posts', JSON.stringify(POSTS));
  pSubscribers.forEach((e) => {
    e();
  });
}
export function _addCommentOnPost(post: IPost, comment: IComment): void {
  if (!POSTS.includes(post)) return;
  POSTS.find((e) => e.id === post.id)?.comments.push(comment);
  localStorage.setItem('posts', JSON.stringify(POSTS));
  pSubscribers.forEach((e) => {
    e();
  });
}
export function _addChat(chatText: string, chatName: string): void {
  CHATS[chatName].push({
    chatText: chatText,
    isSender: true,
    sent: new Date(),
  });
  cSubscribers.forEach((e) => {
    e();
  });
}
export function _onAddPost(callback: () => void): () => void {
  if (pSubscribers.includes(callback)) return () => {};
  pSubscribers.push(callback);
  return () => {
    pSubscribers.filter((e) => e !== callback);
  };
}
export function _onAddChat(callback: () => void): () => void {
  if (cSubscribers.includes(callback)) return () => {};
  cSubscribers.push(callback);
  return () => {
    cSubscribers.filter((e) => e !== callback);
  };
}

function _readFromLocalStorage() {
  if (!localStorage.getItem('posts')) {
  fetch('https://i.ibb.co/SDK5Lspt/Frame-223.png')
    .then((e) => e.blob())
    .then((e) => {
      _addPost(
        "SPORTS NEWS | 𝘾𝙉𝙎 𝙅𝘼𝘾𝙆 𝙊'𝙇𝘼𝙉𝙏𝙀𝙍𝙉𝙎 𝘽𝘼𝙂 𝙏𝙃𝙀 𝙒𝙄𝙉 𝙁𝙍𝙊𝙈 𝘾𝙀𝘼 𝙍𝙀𝘼𝙋𝙀𝙍𝙎 𝙄𝙉 𝙎𝙋𝙊𝙍𝙏𝙎𝘽𝘼𝙇𝙇 𝙃𝘼𝙏𝙎 𝙈𝙀𝙉 \n \
  \n \
  Earlier this evening, the CNS...\n \
  \n \
  okay pretend may complete caption dito sorry lang haha\n \
  \n \
  #notasportswriter\n \
  #intramurals\n \
  #zimd",
        'The Microscope - NPU-SM',
        [e],
        592,
        _getQuoteUnquoteRealComments(87),
      );
      localStorage.setItem('posts', JSON.stringify(POSTS));
    });
    return;
  };
  const localPosts = (JSON.parse(localStorage.getItem('posts')!) ?? POSTS) as IPost[];
  POSTS.splice(0, POSTS.length, ...localPosts);
  log(POSTS);
}

async function _storeBlob(blob: Blob, name: string) {
  await navigator.storage
    .getDirectory()
    .then((e) => e.getFileHandle(name, { create: true }))
    .then((e) => e.createWritable())
    .then((e) => {
      e.write(blob).then(() => e.close());
    });
}

export function log(a: any): void {
  console.log(a);
}
_readFromLocalStorage();
