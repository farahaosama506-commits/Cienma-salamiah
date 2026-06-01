import { Movie } from '@/types';

export const moviesData: Movie[] = [
  {
    id: '1',
    title: {
      ar: 'Interstellar',
      en: 'Interstellar'
    },
    category: {
      ar: 'خيال علمي / دراما',
      en: 'SCI-FI / DRAMA'
    },
    year: '2014',
    imageUrl: 'https://image.tmdb.org/t/p/original/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    description: {
      ar: 'فيلم خيال علمي ملحمي يتبع فريقًا من رواد الفضاء الذين يسافرون عبر ثقب دودي بحثًا عن موطن جديد للبشرية مع استكشافهم لظواهر الزمن والجاذبية.',
      en: 'A epic sci-fi film follows a team of astronauts who travel through a wormhole in search of a new home for humanity while exploring time and gravity phenomena.'
    },
    isWeekly: true,
    showtimes: ['16:00', '19:00', '21:30']
  },
  {
    id: '2',
    title: {
      ar: 'Catch Me If You Can',
      en: 'Catch Me If You Can'
    },
    category: {
      ar: 'جريمة / دراما',
      en: 'CRIME / DRAMA'
    },
    year: '2002',
    imageUrl: 'https://image.tmdb.org/t/p/original/7rqqIN3UxhBkXyFR1v8VxVojmpU.jpg',
    description: {
      ar: 'قصة حقيقية لفرانك أباجنيل الأب، الذي تمكن قبل عيد ميلاده التاسع عشر من الاحتيال بملايين الدولارات عن طريق التظاهر بأنه طيار وطبيب ومحامٍ.',
      en: 'The true story of Frank Abagnale Sr., who before his 19th birthday, conned millions of dollars by posing as a pilot, doctor, and lawyer.'
    },
    isWeekly: true,
    showtimes: ['17:00', '20:00', '22:30']
  },
  {
    id: '3',
    title: {
      ar: 'Inception',
      en: 'Inception'
    },
    category: {
      ar: 'خيال علمي / أكشن',
      en: 'SCI-FI / ACTION'
    },
    year: '2010',
    imageUrl: 'https://image.tmdb.org/t/p/original/9gk7adHYeDvHkCSEqAvQNLV5Uyi.jpg',
    description: {
      ar: 'لص ماهر يستخرج الأسرار من العقل الباطن عبر مشاركة أحلام الشركات، لكنه يُعرض بمهمة مستحيلة وهي زرع فكرة بدلاً من سرقتها.',
      en: 'A skilled thief extracts secrets from the subconscious through shared corporate dreams, but is given an impossible task of planting an idea instead of stealing one.'
    },
    isWeekly: false,
    showtimes: ['18:00', '21:00']
  },
  {
    id: '4',
    title: {
      ar: 'The Prestige',
      en: 'The Prestige'
    },
    category: {
      ar: 'غموض / دراما',
      en: 'MYSTERY / DRAMA'
    },
    year: '2006',
    imageUrl: 'https://image.tmdb.org/t/p/original/8hN5bT3ZfVhJ0J5jqV6qV7qV7qV.jpg',
    description: {
      ar: 'ساحران متنافسان في لندن الفيكتورية يتصارعان لخلق الخدعة النهائية، مما يؤدي إلى عواقب مأسوية.',
      en: 'Two rival magicians in Victorian London battle to create the ultimate illusion, leading to tragic consequences.'
    },
    isWeekly: false,
    showtimes: ['19:30', '22:00']
  },
  {
    id: '5',
    title: {
      ar: 'The Dark Knight',
      en: 'The Dark Knight'
    },
    category: {
      ar: 'أكشن / جريمة',
      en: 'ACTION / CRIME'
    },
    year: '2008',
    imageUrl: 'https://image.tmdb.org/t/p/original/qJ2tW6WMUDuxQrKO1ETH6jRMjM7.jpg',
    description: {
      ar: 'باتمان يواجه خصمه الأكثر شراسة، الجوكر، الذي يسعى لإثارة الفوضى في جوثام سيتي واختبار حدود البطل.',
      en: 'Batman faces his most formidable foe, the Joker, who seeks to plunge Gotham City into chaos and test the heroes limits.'
    },
    isWeekly: true,
    showtimes: ['20:00', '23:00']
  },
  {
    id: '6',
    title: {
      ar: 'Forrest Gump',
      en: 'Forrest Gump'
    },
    category: {
      ar: 'دراما / كوميديا',
      en: 'DRAMA / COMEDY'
    },
    year: '1994',
    imageUrl: 'https://image.tmdb.org/t/p/original/arw2vcBveWOVZr6pxd9wBai8lWn.jpg',
    description: {
      ar: 'قصة رجل بسيط من ألاباما يؤثر على عقود من التاريخ الأمريكي من خلال حضوره لأحداث كبرى بحكم الصدفة.',
      en: 'The story of a simple man from Alabama who influences decades of American history through his accidental presence at major events.'
    },
    isWeekly: false,
    showtimes: ['15:00', '18:30']
  },
  {
    id: '7',
    title: {
      ar: 'The Godfather',
      en: 'The Godfather'
    },
    category: {
      ar: 'جريمة / دراما',
      en: 'CRIME / DRAMA'
    },
    year: '1972',
    imageUrl: 'https://image.tmdb.org/t/p/original/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
    description: {
      ar: 'العراب يروي قصة عائلة كورليوني الإجرامية تحت قيادة فيتو كورليوني وابنه مايكل.',
      en: 'The Godfather tells the story of the Corleone crime family under the leadership of Vito Corleone and his son Michael.'
    },
    isWeekly: false,
    showtimes: ['21:00']
  },
  {
    id: '8',
    title: {
      ar: "Schindler's List",
      en: "Schindler's List"
    },
    category: {
      ar: 'دراما / تاريخي',
      en: 'DRAMA / HISTORICAL'
    },
    year: '1993',
    imageUrl: 'https://image.tmdb.org/t/p/original/sF1U4EUQS8YHUYjNl3pMGNIXfBq.jpg',
    description: {
      ar: 'قصة حقيقية لأوسكار شندلر، رجل أنقذ حياة أكثر من ألف يهودي خلال المحرقة.',
      en: 'The true story of Oskar Schindler, a man who saved the lives of over a thousand Jews during the Holocaust.'
    },
    isWeekly: false,
    showtimes: ['18:00', '21:30']
  },
  {
    id: '9',
    title: {
      ar: 'Gladiator',
      en: 'Gladiator'
    },
    category: {
      ar: 'أكشن / دراما',
      en: 'ACTION / DRAMA'
    },
    year: '2000',
    imageUrl: 'https://image.tmdb.org/t/p/original/ty8TGRuvJLPUmAR1H1nRIsgwvm.jpg',
    description: {
      ar: 'جنرال روماني يُخون وتُقتل عائلته، يصبح مصارعاً ليحقق العدالة.',
      en: 'A betrayed Roman general whose family is killed becomes a gladiator to seek justice.'
    },
    isWeekly: false,
    showtimes: ['20:00']
  },
  {
    id: '10',
    title: {
      ar: 'The Matrix',
      en: 'The Matrix'
    },
    category: {
      ar: 'خيال علمي / أكشن',
      en: 'SCI-FI / ACTION'
    },
    year: '1999',
    imageUrl: 'https://image.tmdb.org/t/p/original/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    description: {
      ar: 'مخترق كمبيوتر يتعلم من متمردين غامضين الحقيقة المروعة حول واقعه وموقعه في حرب ضد المسيطرين عليه.',
      en: 'A computer hacker learns from mysterious rebels the terrible truth about his reality and his place in the war against his controllers.'
    },
    isWeekly: true,
    showtimes: ['19:00', '22:00']
  }
];

export const weeklyMovies = moviesData.filter(movie => movie.isWeekly);