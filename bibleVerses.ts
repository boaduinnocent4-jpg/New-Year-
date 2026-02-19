export interface BibleVerse {
  verse: number;
  text: string;
}

export interface BibleChapter {
  book: string;
  chapter: number;
  verses: BibleVerse[];
}

// Sample NKJV Bible verses for key chapters
// This includes important chapters from Genesis to Revelation
export const bibleVerses: Record<string, Record<number, BibleVerse[]>> = {
  genesis: {
    1: [
      { verse: 1, text: "In the beginning God created the heavens and the earth." },
      { verse: 2, text: "The earth was without form, and void; and darkness was on the face of the deep. And the Spirit of God was hovering over the face of the waters." },
      { verse: 3, text: "Then God said, 'Let there be light'; and there was light." },
      { verse: 4, text: "And God saw the light, that it was good; and God divided the light from the darkness." },
      { verse: 5, text: "God called the light Day, and the darkness He called Night. So the evening and the morning were the first day." },
      { verse: 26, text: "Then God said, 'Let Us make man in Our image, according to Our likeness; let them have dominion over the fish of the sea, over the birds of the air, and over the cattle, over all the earth and over every creeping thing that creeps on the earth.'" },
      { verse: 27, text: "So God created man in His own image; in the image of God He created him; male and female He created them." },
      { verse: 28, text: "Then God blessed them, and God said to them, 'Be fruitful and multiply; fill the earth and subdue it; have dominion over the fish of the sea, over the birds of the air, and over every living thing that moves on the earth.'" },
    ],
    3: [
      { verse: 1, text: "Now the serpent was more cunning than any beast of the field which the LORD God had made. And he said to the woman, 'Has God indeed said, You shall not eat of every tree of the garden'" },
      { verse: 6, text: "So when the woman saw that the tree was good for food, that it was pleasant to the eyes, and a tree desirable to make one wise, she took of its fruit and ate. She also gave to her husband with her, and he ate." },
      { verse: 15, text: "And I will put enmity between you and the woman, and between your seed and her Seed; He shall bruise your head, and you shall bruise His heel." },
    ],
  },
  john: {
    3: [
      { verse: 1, text: "There was a man of the Pharisees named Nicodemus, a ruler of the Jews." },
      { verse: 2, text: "This man came to Jesus by night and said to Him, 'Rabbi, we know that You are a teacher come from God; for no one can do these signs that You do unless God is with him.'" },
      { verse: 3, text: "Jesus answered and said to him, 'Most assuredly, I say to you, unless one is born again, he cannot see the kingdom of God.'" },
      { verse: 4, text: "Nicodemus said to Him, 'How can a man be born when he is old? Can he enter a second time into his mother's womb and be born?'" },
      { verse: 5, text: "Jesus answered, 'Most assuredly, I say to you, unless one is born of water and the Spirit, he cannot enter the kingdom of God.'" },
      { verse: 6, text: "That which is born of the flesh is flesh, and that which is born of the Spirit is spirit." },
      { verse: 7, text: "Do not marvel that I said to you, 'You must be born again.'" },
      { verse: 16, text: "For God so loved the world that He gave His only begotten Son, that whoever believes in Him should not perish but have everlasting life." },
      { verse: 17, text: "For God did not send His Son into the world to condemn the world, but that the world through Him might be saved." },
      { verse: 18, text: "He who believes in Him is not condemned; but he who does not believe is condemned already, because he has not believed in the name of the only begotten Son of God." },
      { verse: 19, text: "And this is the condemnation, that the light has come into the world, and men loved darkness rather than light, because their deeds were evil." },
      { verse: 20, text: "For everyone practicing evil hates the light and does not come to the light, lest his deeds should be exposed." },
      { verse: 21, text: "But he who does the truth comes to the light, that his deeds may be clearly seen, that they have been done in God." },
    ],
    14: [
      { verse: 1, text: "Let not your heart be troubled; you believe in God, believe also in Me." },
      { verse: 2, text: "In My Father's house are many mansions; if it were not so, I would have told you. I go to prepare a place for you." },
      { verse: 3, text: "And if I go and prepare a place for you, I will come again and receive you to Myself; that where I am, there you may be also." },
      { verse: 6, text: "Jesus said to him, 'I am the way, the truth, and the life. No one comes to the Father except through Me.'" },
    ],
  },
  romans: {
    1: [
      { verse: 16, text: "For I am not ashamed of the gospel of Christ, for it is the power of God to salvation for everyone who believes, for the Jew first and also for the Greek." },
      { verse: 17, text: "For in it the righteousness of God is revealed from faith to faith; as it is written, 'The just shall live by faith.'" },
    ],
    3: [
      { verse: 23, text: "for all have sinned and fall short of the glory of God," },
      { verse: 24, text: "being justified freely by His grace through the redemption that is in Christ Jesus," },
    ],
    5: [
      { verse: 8, text: "But God demonstrates His own love toward us, in that while we were still sinners, Christ died for us." },
    ],
    6: [
      { verse: 23, text: "For the wages of sin is death, but the gift of God is eternal life in Christ Jesus our Lord." },
    ],
    10: [
      { verse: 9, text: "that if you confess with your mouth the Lord Jesus and believe in your heart that God has raised Him from the dead, you will be saved." },
      { verse: 10, text: "For with the heart one believes unto righteousness, and with the mouth confession is made unto salvation." },
      { verse: 13, text: "For 'whoever calls on the name of the LORD shall be saved.'" },
    ],
  },
  matthew: {
    4: [
      { verse: 17, text: "From that time Jesus began to preach and to say, 'Repent, for the kingdom of heaven is at hand.'" },
    ],
    5: [
      { verse: 3, text: "Blessed are the poor in spirit, for theirs is the kingdom of heaven." },
      { verse: 4, text: "Blessed are those who mourn, for they shall be comforted." },
      { verse: 5, text: "Blessed are the meek, for they shall inherit the earth." },
      { verse: 6, text: "Blessed are those who hunger and thirst for righteousness, for they shall be filled." },
    ],
    28: [
      { verse: 18, text: "And Jesus came and spoke to them, saying, 'All authority has been given to Me in heaven and on earth.'" },
      { verse: 19, text: "Go therefore and make disciples of all the nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit," },
      { verse: 20, text: "teaching them to observe all things that I have commanded you; and lo, I am with you always, even to the end of the age. Amen." },
    ],
  },
  psalms: {
    1: [
      { verse: 1, text: "Blessed is the man who walks not in the counsel of the ungodly, nor stands in the path of sinners, nor sits in the seat of the scornful;" },
      { verse: 2, text: "But his delight is in the law of the LORD, and in His law he meditates day and night." },
      { verse: 3, text: "He shall be like a tree planted by the rivers of water, that brings forth its fruit in its season, whose leaf also shall not wither; and whatever he does shall prosper." },
    ],
    23: [
      { verse: 1, text: "The LORD is my shepherd; I shall not want." },
      { verse: 2, text: "He makes me to lie down in green pastures; He leads me beside the still waters." },
      { verse: 3, text: "He restores my soul; He leads me in the paths of righteousness for His name's sake." },
      { verse: 4, text: "Yea, though I walk through the valley of the shadow of death, I will fear no evil; for You are with me; Your rod and Your staff, they comfort me." },
      { verse: 5, text: "You prepare a table before me in the presence of my enemies; You anoint my head with oil; my cup runs over." },
      { verse: 6, text: "Surely goodness and mercy shall follow me all the days of my life; and I will dwell in the house of the LORD forever." },
    ],
    119: [
      { verse: 11, text: "Your word I have hidden in my heart, that I might not sin against You." },
      { verse: 105, text: "Your word is a lamp to my feet and a light to my path." },
    ],
  },
  proverbs: {
    1: [
      { verse: 7, text: "The fear of the LORD is the beginning of knowledge, but fools despise wisdom and instruction." },
    ],
    3: [
      { verse: 5, text: "Trust in the LORD with all your heart, and lean not on your own understanding;" },
      { verse: 6, text: "In all your ways acknowledge Him, and He shall direct your paths." },
    ],
  },
  hebrews: {
    1: [
      { verse: 1, text: "God, who at various times and in various ways spoke in time past to the fathers by the prophets," },
      { verse: 2, text: "has in these last days spoken to us by His Son, whom He has appointed heir of all things, through whom also He made the worlds;" },
    ],
    4: [
      { verse: 12, text: "For the word of God is living and powerful, and sharper than any two-edged sword, piercing even to the division of soul and spirit, and of joints and marrow, and is a discerner of the thoughts and intents of the heart." },
    ],
    11: [
      { verse: 1, text: "Now faith is the substance of things hoped for, the evidence of things not seen." },
      { verse: 6, text: "But without faith it is impossible to please Him, for he who comes to God must believe that He is, and that He is a rewarder of those who diligently seek Him." },
    ],
  },
  revelation: {
    1: [
      { verse: 1, text: "The Revelation of Jesus Christ, which God gave Him to show His servants—things which must shortly take place. And He sent and signified it by His angel to His servant John," },
      { verse: 3, text: "Blessed is he who reads and those who hear the words of this prophecy, and keep those things which are written in it; for the time is near." },
      { verse: 8, text: "'I am the Alpha and the Omega, the Beginning and the End,' says the Lord, 'who is and who was and who is to come, the Almighty.'" },
    ],
    21: [
      { verse: 1, text: "Now I saw a new heaven and a new earth, for the first heaven and the first earth had passed away. Also there was no more sea." },
      { verse: 2, text: "Then I, John, saw the holy city, New Jerusalem, coming down out of heaven from God, prepared as a bride adorned for her husband." },
      { verse: 3, text: "And I heard a loud voice from heaven saying, 'Behold, the tabernacle of God is with men, and He will dwell with them, and they shall be His people. God Himself will be with them and be their God.'" },
      { verse: 4, text: "And God will wipe away every tear from their eyes; there shall be no more death, nor sorrow, nor crying. There shall be no more pain, for the former things have passed away." },
    ],
    22: [
      { verse: 20, text: "He who testifies to these things says, 'Surely I am coming quickly.' Amen. Even so, come, Lord Jesus!" },
      { verse: 21, text: "The grace of our Lord Jesus Christ be with you all. Amen." },
    ],
  },
  acts: {
    2: [
      { verse: 38, text: "Then Peter said to them, 'Repent, and let every one of you be baptized in the name of Jesus Christ for the remission of sins; and you shall receive the gift of the Holy Spirit.'" },
    ],
    4: [
      { verse: 12, text: "Nor is there salvation in any other, for there is no other name under heaven given among men by which we must be saved." },
    ],
  },
  ephesians: {
    2: [
      { verse: 8, text: "For by grace you have been saved through faith, and that not of yourselves; it is the gift of God," },
      { verse: 9, text: "not of works, lest anyone should boast." },
    ],
  },
  isaiah: {
    53: [
      { verse: 5, text: "But He was wounded for our transgressions, He was bruised for our iniquities; the chastisement for our peace was upon Him, and by His stripes we are healed." },
    ],
  },
  philippians: {
    4: [
      { verse: 6, text: "Be anxious for nothing, but in everything by prayer and supplication, with thanksgiving, let your requests be made known to God;" },
      { verse: 7, text: "and the peace of God, which surpasses all understanding, will guard your hearts and minds through Christ Jesus." },
      { verse: 13, text: "I can do all things through Christ who strengthens me." },
    ],
  },
  colossians: {
    3: [
      { verse: 16, text: "Let the word of Christ dwell in you richly in all wisdom, teaching and admonishing one another in psalms and hymns and spiritual songs, singing with grace in your hearts to the Lord." },
    ],
  },
  james: {
    1: [
      { verse: 22, text: "But be doers of the word, and not hearers only, deceiving yourselves." },
    ],
    4: [
      { verse: 8, text: "Draw near to God and He will draw near to you. Cleanse your hands, you sinners; and purify your hearts, you double-minded." },
    ],
    5: [
      { verse: 16, text: "Confess your trespasses to one another, and pray for one another, that you may be healed. The effective, fervent prayer of a righteous man avails much." },
    ],
  },
  firstthessalonians: {
    5: [
      { verse: 16, text: "Rejoice always," },
      { verse: 17, text: "pray without ceasing," },
      { verse: 18, text: "in everything give thanks; for this is the will of God in Christ Jesus for you." },
    ],
  },
  secondtimothy: {
    3: [
      { verse: 16, text: "All Scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness," },
      { verse: 17, text: "that the man of God may be complete, thoroughly equipped for every good work." },
    ],
  },
  firstpeter: {
    2: [
      { verse: 24, text: "who Himself bore our sins in His own body on the tree, that we, having died to sins, might live for righteousness—by whose stripes you were healed." },
    ],
  },
  firstjohn: {
    1: [
      { verse: 9, text: "If we confess our sins, He is faithful and just to forgive us our sins and to cleanse us from all unrighteousness." },
    ],
  },
  luke: {
    15: [
      { verse: 10, text: "Likewise, I say to you, there is joy in the presence of the angels of God over one sinner who repents." },
    ],
  },
  mark: {
    1: [
      { verse: 15, text: "and saying, 'The time is fulfilled, and the kingdom of God is at hand. Repent, and believe in the gospel.'" },
    ],
    16: [
      { verse: 15, text: "And He said to them, 'Go into all the world and preach the gospel to every creature.'" },
      { verse: 16, text: "He who believes and is baptized will be saved; but he who does not believe will be condemned." },
    ],
  },
};

export const getVerses = (bookId: string, chapter: number): BibleVerse[] => {
  return bibleVerses[bookId]?.[chapter] || [];
};

export const hasVerses = (bookId: string, chapter: number): boolean => {
  return !!bibleVerses[bookId]?.[chapter];
};

// Default passage for initial load
export const getDefaultPassage = (): { book: string; chapter: number; verses: BibleVerse[] } => {
  return {
    book: 'john',
    chapter: 3,
    verses: bibleVerses.john[3],
  };
};
