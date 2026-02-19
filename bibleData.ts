export interface BibleBook {
  id: string;
  name: string;
  testament: 'old' | 'new';
  chapters: number;
  category: string;
}

export const bibleBooks: BibleBook[] = [
  // Old Testament - Law
  { id: 'genesis', name: 'Genesis', testament: 'old', chapters: 50, category: 'Law' },
  { id: 'exodus', name: 'Exodus', testament: 'old', chapters: 40, category: 'Law' },
  { id: 'leviticus', name: 'Leviticus', testament: 'old', chapters: 27, category: 'Law' },
  { id: 'numbers', name: 'Numbers', testament: 'old', chapters: 36, category: 'Law' },
  { id: 'deuteronomy', name: 'Deuteronomy', testament: 'old', chapters: 34, category: 'Law' },
  
  // Old Testament - History
  { id: 'joshua', name: 'Joshua', testament: 'old', chapters: 24, category: 'History' },
  { id: 'judges', name: 'Judges', testament: 'old', chapters: 21, category: 'History' },
  { id: 'ruth', name: 'Ruth', testament: 'old', chapters: 4, category: 'History' },
  { id: '1samuel', name: '1 Samuel', testament: 'old', chapters: 31, category: 'History' },
  { id: '2samuel', name: '2 Samuel', testament: 'old', chapters: 24, category: 'History' },
  { id: '1kings', name: '1 Kings', testament: 'old', chapters: 22, category: 'History' },
  { id: '2kings', name: '2 Kings', testament: 'old', chapters: 25, category: 'History' },
  { id: '1chronicles', name: '1 Chronicles', testament: 'old', chapters: 29, category: 'History' },
  { id: '2chronicles', name: '2 Chronicles', testament: 'old', chapters: 36, category: 'History' },
  { id: 'ezra', name: 'Ezra', testament: 'old', chapters: 10, category: 'History' },
  { id: 'nehemiah', name: 'Nehemiah', testament: 'old', chapters: 13, category: 'History' },
  { id: 'esther', name: 'Esther', testament: 'old', chapters: 10, category: 'History' },
  
  // Old Testament - Poetry & Wisdom
  { id: 'job', name: 'Job', testament: 'old', chapters: 42, category: 'Poetry' },
  { id: 'psalms', name: 'Psalms', testament: 'old', chapters: 150, category: 'Poetry' },
  { id: 'proverbs', name: 'Proverbs', testament: 'old', chapters: 31, category: 'Poetry' },
  { id: 'ecclesiastes', name: 'Ecclesiastes', testament: 'old', chapters: 12, category: 'Poetry' },
  { id: 'songofsolomon', name: 'Song of Solomon', testament: 'old', chapters: 8, category: 'Poetry' },
  
  // Old Testament - Major Prophets
  { id: 'isaiah', name: 'Isaiah', testament: 'old', chapters: 66, category: 'Major Prophets' },
  { id: 'jeremiah', name: 'Jeremiah', testament: 'old', chapters: 52, category: 'Major Prophets' },
  { id: 'lamentations', name: 'Lamentations', testament: 'old', chapters: 5, category: 'Major Prophets' },
  { id: 'ezekiel', name: 'Ezekiel', testament: 'old', chapters: 48, category: 'Major Prophets' },
  { id: 'daniel', name: 'Daniel', testament: 'old', chapters: 12, category: 'Major Prophets' },
  
  // Old Testament - Minor Prophets
  { id: 'hosea', name: 'Hosea', testament: 'old', chapters: 14, category: 'Minor Prophets' },
  { id: 'joel', name: 'Joel', testament: 'old', chapters: 3, category: 'Minor Prophets' },
  { id: 'amos', name: 'Amos', testament: 'old', chapters: 9, category: 'Minor Prophets' },
  { id: 'obadiah', name: 'Obadiah', testament: 'old', chapters: 1, category: 'Minor Prophets' },
  { id: 'jonah', name: 'Jonah', testament: 'old', chapters: 4, category: 'Minor Prophets' },
  { id: 'micah', name: 'Micah', testament: 'old', chapters: 7, category: 'Minor Prophets' },
  { id: 'nahum', name: 'Nahum', testament: 'old', chapters: 3, category: 'Minor Prophets' },
  { id: 'habakkuk', name: 'Habakkuk', testament: 'old', chapters: 3, category: 'Minor Prophets' },
  { id: 'zephaniah', name: 'Zephaniah', testament: 'old', chapters: 3, category: 'Minor Prophets' },
  { id: 'haggai', name: 'Haggai', testament: 'old', chapters: 2, category: 'Minor Prophets' },
  { id: 'zechariah', name: 'Zechariah', testament: 'old', chapters: 14, category: 'Minor Prophets' },
  { id: 'malachi', name: 'Malachi', testament: 'old', chapters: 4, category: 'Minor Prophets' },
  
  // New Testament - Gospels
  { id: 'matthew', name: 'Matthew', testament: 'new', chapters: 28, category: 'Gospels' },
  { id: 'mark', name: 'Mark', testament: 'new', chapters: 16, category: 'Gospels' },
  { id: 'luke', name: 'Luke', testament: 'new', chapters: 24, category: 'Gospels' },
  { id: 'john', name: 'John', testament: 'new', chapters: 21, category: 'Gospels' },
  
  // New Testament - History
  { id: 'acts', name: 'Acts', testament: 'new', chapters: 28, category: 'History' },
  
  // New Testament - Paul's Letters
  { id: 'romans', name: 'Romans', testament: 'new', chapters: 16, category: 'Pauline Epistles' },
  { id: '1corinthians', name: '1 Corinthians', testament: 'new', chapters: 16, category: 'Pauline Epistles' },
  { id: '2corinthians', name: '2 Corinthians', testament: 'new', chapters: 13, category: 'Pauline Epistles' },
  { id: 'galatians', name: 'Galatians', testament: 'new', chapters: 6, category: 'Pauline Epistles' },
  { id: 'ephesians', name: 'Ephesians', testament: 'new', chapters: 6, category: 'Pauline Epistles' },
  { id: 'philippians', name: 'Philippians', testament: 'new', chapters: 4, category: 'Pauline Epistles' },
  { id: 'colossians', name: 'Colossians', testament: 'new', chapters: 4, category: 'Pauline Epistles' },
  { id: '1thessalonians', name: '1 Thessalonians', testament: 'new', chapters: 5, category: 'Pauline Epistles' },
  { id: '2thessalonians', name: '2 Thessalonians', testament: 'new', chapters: 3, category: 'Pauline Epistles' },
  { id: '1timothy', name: '1 Timothy', testament: 'new', chapters: 6, category: 'Pauline Epistles' },
  { id: '2timothy', name: '2 Timothy', testament: 'new', chapters: 4, category: 'Pauline Epistles' },
  { id: 'titus', name: 'Titus', testament: 'new', chapters: 3, category: 'Pauline Epistles' },
  { id: 'philemon', name: 'Philemon', testament: 'new', chapters: 1, category: 'Pauline Epistles' },
  
  // New Testament - General Letters
  { id: 'hebrews', name: 'Hebrews', testament: 'new', chapters: 13, category: 'General Epistles' },
  { id: 'james', name: 'James', testament: 'new', chapters: 5, category: 'General Epistles' },
  { id: '1peter', name: '1 Peter', testament: 'new', chapters: 5, category: 'General Epistles' },
  { id: '2peter', name: '2 Peter', testament: 'new', chapters: 3, category: 'General Epistles' },
  { id: '1john', name: '1 John', testament: 'new', chapters: 5, category: 'General Epistles' },
  { id: '2john', name: '2 John', testament: 'new', chapters: 1, category: 'General Epistles' },
  { id: '3john', name: '3 John', testament: 'new', chapters: 1, category: 'General Epistles' },
  { id: 'jude', name: 'Jude', testament: 'new', chapters: 1, category: 'General Epistles' },
  
  // New Testament - Prophecy
  { id: 'revelation', name: 'Revelation', testament: 'new', chapters: 22, category: 'Prophecy' },
];

export const getBookById = (id: string): BibleBook | undefined => {
  return bibleBooks.find(book => book.id === id);
};

export const getOldTestamentBooks = (): BibleBook[] => {
  return bibleBooks.filter(book => book.testament === 'old');
};

export const getNewTestamentBooks = (): BibleBook[] => {
  return bibleBooks.filter(book => book.testament === 'new');
};

export const getChapterNumbers = (bookId: string): number[] => {
  const book = getBookById(bookId);
  if (!book) return [];
  return Array.from({ length: book.chapters }, (_, i) => i + 1);
};
