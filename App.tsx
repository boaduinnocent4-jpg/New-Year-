import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Menu, X, Mail, Phone, BookOpen, 
  ChevronLeft, ChevronRight, Send,
  Cross, Scroll
} from 'lucide-react';
import { bibleBooks, getChapterNumbers } from './data/bibleData';
import { getVerses } from './data/bibleVerses';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<string>('john');
  const [selectedChapter, setSelectedChapter] = useState<number>(3);
  const [navVisible, setNavVisible] = useState(false);
  
  const heroRef = useRef<HTMLDivElement>(null);
  const gospelRef = useRef<HTMLDivElement>(null);
  const salvationRef = useRef<HTMLDivElement>(null);
  const bibleGatewayRef = useRef<HTMLDivElement>(null);
  const bibleReaderRef = useRef<HTMLDivElement>(null);
  const worshipRef = useRef<HTMLDivElement>(null);
  const faithRef = useRef<HTMLDivElement>(null);
  const prayerRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  // Show nav after scrolling past hero
  useEffect(() => {
    const handleScroll = () => {
      setNavVisible(window.scrollY > window.innerHeight * 0.5);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initialize GSAP ScrollTrigger animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Section - Exit animation
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });
      
      heroTl.fromTo('.hero-headline', 
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
      heroTl.fromTo('.hero-subheadline',
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0, ease: 'power2.in' },
        0.72
      );
      heroTl.fromTo('.hero-cta',
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.74
      );
      heroTl.fromTo('.hero-bg',
        { scale: 1, x: 0 },
        { scale: 1.08, x: '6vw', ease: 'power2.in' },
        0.7
      );

      // Gospel Section
      const gospelTl = gsap.timeline({
        scrollTrigger: {
          trigger: gospelRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      gospelTl.fromTo('.gospel-headline',
        { x: '-50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );
      gospelTl.fromTo('.gospel-body',
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.05
      );
      gospelTl.fromTo('.gospel-card',
        { x: '50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.1
      );
      gospelTl.fromTo('.gospel-bg',
        { scale: 1.1, x: '-6vw' },
        { scale: 1, x: 0, ease: 'power2.out' },
        0
      );

      // Gospel Exit
      gospelTl.fromTo('.gospel-headline',
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
      gospelTl.fromTo('.gospel-body',
        { y: 0, opacity: 1 },
        { y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
      gospelTl.fromTo('.gospel-card',
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Salvation Section
      const salvationTl = gsap.timeline({
        scrollTrigger: {
          trigger: salvationRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      salvationTl.fromTo('.salvation-headline',
        { y: '60vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0
      );
      salvationTl.fromTo('.salvation-subheadline',
        { y: '8vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.08
      );
      salvationTl.fromTo('.salvation-bg',
        { scale: 1.12, y: '8vh' },
        { scale: 1, y: 0, ease: 'power2.out' },
        0
      );

      // Salvation Exit
      salvationTl.fromTo('.salvation-headline',
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
      salvationTl.fromTo('.salvation-subheadline',
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Bible Gateway Section
      const bibleGatewayTl = gsap.timeline({
        scrollTrigger: {
          trigger: bibleGatewayRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      bibleGatewayTl.fromTo('.gateway-headline',
        { x: '-55vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );
      bibleGatewayTl.fromTo('.gateway-preview',
        { x: '55vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.1
      );

      // Bible Gateway Exit
      bibleGatewayTl.fromTo('.gateway-headline',
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
      bibleGatewayTl.fromTo('.gateway-preview',
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Worship Section
      const worshipTl = gsap.timeline({
        scrollTrigger: {
          trigger: worshipRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      worshipTl.fromTo('.worship-headline',
        { scale: 0.86, opacity: 0, y: '10vh' },
        { scale: 1, opacity: 1, y: 0, ease: 'power2.out' },
        0
      );
      worshipTl.fromTo('.worship-subheadline',
        { y: '6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.1
      );

      // Worship Exit
      worshipTl.fromTo('.worship-headline',
        { opacity: 1, scale: 1 },
        { opacity: 0, scale: 1.03, ease: 'power2.in' },
        0.7
      );

      // Faith Section
      const faithTl = gsap.timeline({
        scrollTrigger: {
          trigger: faithRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      faithTl.fromTo('.faith-headline',
        { x: '-55vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );
      faithTl.fromTo('.faith-body',
        { y: '8vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.08
      );
      faithTl.fromTo('.faith-card',
        { x: '55vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.1
      );

      // Faith Exit
      faithTl.fromTo('.faith-headline',
        { x: 0, opacity: 1 },
        { x: '-16vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
      faithTl.fromTo('.faith-card',
        { x: 0, opacity: 1 },
        { x: '16vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Prayer Section
      const prayerTl = gsap.timeline({
        scrollTrigger: {
          trigger: prayerRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      prayerTl.fromTo('.prayer-headline',
        { y: '60vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0
      );
      prayerTl.fromTo('.prayer-subheadline',
        { y: '8vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.08
      );
      prayerTl.fromTo('.prayer-cta',
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.12
      );

      // Prayer Exit
      prayerTl.fromTo('.prayer-headline',
        { y: 0, opacity: 1 },
        { y: '-14vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
      prayerTl.fromTo('.prayer-cta',
        { y: 0, opacity: 1 },
        { y: '6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Flowing sections animation
      gsap.fromTo('.reader-header',
        { y: 24, opacity: 0 },
        {
          y: 0, opacity: 1,
          scrollTrigger: {
            trigger: bibleReaderRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: true,
          }
        }
      );

      gsap.fromTo('.contact-content',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1,
          scrollTrigger: {
            trigger: contactRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: true,
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const currentBook = bibleBooks.find(b => b.id === selectedBook);
  const chapters = currentBook ? getChapterNumbers(selectedBook) : [];
  const verses = getVerses(selectedBook, selectedChapter);

  const handleBookChange = (bookId: string) => {
    setSelectedBook(bookId);
    setSelectedChapter(1);
  };

  const handleChapterChange = (chapter: number) => {
    setSelectedChapter(chapter);
  };

  const goToNextChapter = () => {
    if (currentBook && selectedChapter < currentBook.chapters) {
      setSelectedChapter(selectedChapter + 1);
    }
  };

  const goToPrevChapter = () => {
    if (selectedChapter > 1) {
      setSelectedChapter(selectedChapter - 1);
    }
  };

  return (
    <div className="relative">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navVisible ? 'bg-[#0B0F1C]/90 backdrop-blur-md' : 'bg-transparent'}`}>
        <div className="flex items-center justify-between px-6 lg:px-12 h-20">
          <button 
            onClick={() => scrollToSection(heroRef)}
            className="font-heading text-gold text-sm tracking-widest uppercase"
          >
            Pastor Kenneth Acheampong
          </button>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <button onClick={() => scrollToSection(gospelRef)} className="text-warm-white/80 hover:text-gold text-sm tracking-wide transition-colors">About</button>
            <button onClick={() => scrollToSection(bibleReaderRef)} className="text-warm-white/80 hover:text-gold text-sm tracking-wide transition-colors">Bible</button>
            <button onClick={() => scrollToSection(worshipRef)} className="text-warm-white/80 hover:text-gold text-sm tracking-wide transition-colors">Worship</button>
            <button onClick={() => scrollToSection(faithRef)} className="text-warm-white/80 hover:text-gold text-sm tracking-wide transition-colors">Faith</button>
            <button onClick={() => scrollToSection(prayerRef)} className="text-warm-white/80 hover:text-gold text-sm tracking-wide transition-colors">Prayer</button>
            <button onClick={() => scrollToSection(contactRef)} className="text-warm-white/80 hover:text-gold text-sm tracking-wide transition-colors">Contact</button>
          </div>
          
          <div className="hidden lg:block">
            <button className="btn-gold-outline text-xs py-2 px-6">Donate</button>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-warm-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-[#0B0F1C]/95 backdrop-blur-md border-t border-gold/20">
            <div className="flex flex-col p-6 gap-4">
              <button onClick={() => scrollToSection(gospelRef)} className="text-warm-white text-left py-2">About</button>
              <button onClick={() => scrollToSection(bibleReaderRef)} className="text-warm-white text-left py-2">Bible</button>
              <button onClick={() => scrollToSection(worshipRef)} className="text-warm-white text-left py-2">Worship</button>
              <button onClick={() => scrollToSection(faithRef)} className="text-warm-white text-left py-2">Faith</button>
              <button onClick={() => scrollToSection(prayerRef)} className="text-warm-white text-left py-2">Prayer</button>
              <button onClick={() => scrollToSection(contactRef)} className="text-warm-white text-left py-2">Contact</button>
              <button className="btn-gold-outline text-xs py-2 px-6 mt-4 w-fit">Donate</button>
            </div>
          </div>
        )}
      </nav>

      {/* Section 1: Hero */}
      <section ref={heroRef} className="section-pinned z-10">
        <div className="hero-bg absolute inset-0">
          <img 
            src="/hero_pastor.jpg" 
            alt="Pastor Kenneth Acheampong"
            className="w-full h-full object-cover"
          />
          <div className="gradient-overlay absolute inset-0" />
          <div className="vignette" />
        </div>
        
        <div className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-[8vw]">
          <div className="max-w-2xl">
            <h1 className="hero-headline text-4xl md:text-5xl lg:text-6xl font-heading text-warm-white uppercase tracking-widest mb-6">
              Pastor Kenneth<br />Acheampong
            </h1>
            <div className="hairline w-32 mb-8" />
            <p className="hero-subheadline text-lg md:text-xl text-warm-white/90 font-body leading-relaxed mb-10 max-w-xl">
              Preaching the Gospel of Jesus Christ and the call to repentance—truth for today, hope for eternity.
            </p>
            <div className="hero-cta flex flex-wrap gap-4">
              <button 
                onClick={() => scrollToSection(bibleReaderRef)}
                className="btn-gold"
              >
                Explore the Bible
              </button>
              <button 
                onClick={() => scrollToSection(contactRef)}
                className="btn-gold-outline"
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-6 lg:left-[8vw] z-10">
          <p className="text-gold/70 text-xs tracking-widest uppercase">NKJV • Scripture for life</p>
        </div>
      </section>

      {/* Section 2: Gospel & Repentance */}
      <section ref={gospelRef} className="section-pinned z-20">
        <div className="gospel-bg absolute inset-0">
          <img 
            src="/bible_open_wood.jpg" 
            alt="Open Bible"
            className="w-full h-full object-cover"
          />
          <div className="gradient-overlay absolute inset-0" />
          <div className="vignette" />
        </div>
        
        <div className="relative z-10 h-full flex items-center px-6 lg:px-[8vw]">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
            <div>
              <h2 className="gospel-headline text-3xl md:text-4xl lg:text-5xl font-heading text-warm-white uppercase tracking-widest mb-8">
                The Gospel<br />& Repentance
              </h2>
              <div className="hairline w-24 mb-8" />
              <p className="gospel-body text-lg text-warm-white/85 font-body leading-relaxed max-w-lg">
                We proclaim Christ crucified and risen, and we call every heart to turn from sin and walk in newness of life.
              </p>
            </div>
            
            <div className="gospel-card verse-card ml-auto max-w-md">
              <Cross className="text-gold mb-4" size={32} />
              <p className="text-warm-white text-lg font-serif italic leading-relaxed mb-4">
                "Repent, for the kingdom of heaven is at hand."
              </p>
              <p className="text-gold text-sm tracking-wider">— Matthew 4:17 (NKJV)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Salvation */}
      <section ref={salvationRef} className="section-pinned z-30">
        <div className="salvation-bg absolute inset-0">
          <img 
            src="/cross_hill.jpg" 
            alt="Cross on hill"
            className="w-full h-full object-cover"
          />
          <div className="gradient-overlay-center absolute inset-0 bg-[#0B0F1C]/60" />
          <div className="vignette" />
        </div>
        
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <h2 className="salvation-headline text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-heading text-warm-white uppercase tracking-widest mb-8 max-w-4xl">
            Salvation is Found<br />in Jesus Christ
          </h2>
          <div className="hairline w-24 mb-8 mx-auto" />
          <p className="salvation-subheadline text-lg md:text-xl text-warm-white/85 font-body leading-relaxed max-w-2xl mb-10">
            By grace through faith—not by works, not by chance, but by the finished work of the cross.
          </p>
          <button 
            onClick={() => scrollToSection(bibleReaderRef)}
            className="text-gold hover:text-warm-white flex items-center gap-2 transition-colors tracking-wider"
          >
            Read the Word <ChevronRight size={18} />
          </button>
        </div>
      </section>

      {/* Section 4: Bible Gateway */}
      <section ref={bibleGatewayRef} className="section-pinned z-40">
        <div className="absolute inset-0">
          <img 
            src="/bible_reader.jpg" 
            alt="Reading Bible"
            className="w-full h-full object-cover"
          />
          <div className="gradient-overlay absolute inset-0" />
          <div className="vignette" />
        </div>
        
        <div className="relative z-10 h-full flex items-center px-6 lg:px-[8vw]">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
            <div className="gateway-headline">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading text-warm-white uppercase tracking-widest mb-8">
                The Bible
              </h2>
              <div className="hairline w-24 mb-8" />
              <p className="text-lg text-warm-white/85 font-body leading-relaxed max-w-lg mb-8">
                All Scripture is given by inspiration of God. Read the NKJV from Genesis to Revelation—chapter by chapter.
              </p>
              <button 
                onClick={() => scrollToSection(bibleReaderRef)}
                className="btn-gold"
              >
                Open the Reader
              </button>
            </div>
            
            <div className="gateway-preview reader-panel hidden lg:block">
              <p className="text-gold text-xs tracking-widest uppercase mb-4">Now reading</p>
              <h3 className="text-warm-white font-heading text-xl mb-4">Romans 1:16-17</h3>
              <p className="text-warm-white/80 font-serif leading-relaxed italic">
                "For I am not ashamed of the gospel of Christ, for it is the power of God to salvation for everyone who believes... For in it the righteousness of God is revealed from faith to faith..."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Bible Reader */}
      <section ref={bibleReaderRef} className="relative z-50 bg-[#141B2D] min-h-screen py-20">
        <div className="reader-header px-6 lg:px-[8vw]">
          <h2 className="text-3xl md:text-4xl font-heading text-warm-white uppercase tracking-widest mb-4">
            NKJV Bible
          </h2>
          <p className="text-muted-blue text-lg mb-8">Choose a book and chapter to read.</p>
          
          {/* Bible Controls */}
          <div className="flex flex-wrap gap-4 mb-12">
            <select 
              value={selectedBook}
              onChange={(e) => handleBookChange(e.target.value)}
              className="bg-[#0B0F1C] border border-gold/40 text-warm-white px-4 py-3 font-body focus:border-gold outline-none"
            >
              <optgroup label="Old Testament">
                {bibleBooks.filter(b => b.testament === 'old').map(book => (
                  <option key={book.id} value={book.id}>{book.name}</option>
                ))}
              </optgroup>
              <optgroup label="New Testament">
                {bibleBooks.filter(b => b.testament === 'new').map(book => (
                  <option key={book.id} value={book.id}>{book.name}</option>
                ))}
              </optgroup>
            </select>
            
            <select 
              value={selectedChapter}
              onChange={(e) => handleChapterChange(Number(e.target.value))}
              className="bg-[#0B0F1C] border border-gold/40 text-warm-white px-4 py-3 font-body focus:border-gold outline-none"
            >
              {chapters.map(ch => (
                <option key={ch} value={ch}>Chapter {ch}</option>
              ))}
            </select>
            
            <div className="flex gap-2">
              <button 
                onClick={goToPrevChapter}
                disabled={selectedChapter <= 1}
                className="bg-[#0B0F1C] border border-gold/40 text-warm-white p-3 hover:border-gold disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={goToNextChapter}
                disabled={!currentBook || selectedChapter >= currentBook.chapters}
                className="bg-[#0B0F1C] border border-gold/40 text-warm-white p-3 hover:border-gold disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
        
        {/* Bible Text */}
        <div className="px-6 lg:px-[8vw]">
          <div className="reader-panel max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gold/20">
              <BookOpen className="text-gold" size={24} />
              <h3 className="text-2xl font-heading text-warm-white">
                {currentBook?.name} {selectedChapter}
              </h3>
              <span className="text-muted-blue text-sm ml-auto">NKJV</span>
            </div>
            
            {verses.length > 0 ? (
              <div className="space-y-4">
                {verses.map((verse) => (
                  <p key={verse.verse} className="text-warm-white/90 font-serif text-lg leading-relaxed">
                    <sup className="text-gold mr-2 text-sm">{verse.verse}</sup>
                    {verse.text}
                  </p>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-blue mb-4">Scripture passage loading...</p>
                <p className="text-warm-white/60 text-sm italic">
                  "All Scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness..." — 2 Timothy 3:16
                </p>
              </div>
            )}
            
            {/* Chapter Navigation */}
            <div className="flex justify-between mt-12 pt-6 border-t border-gold/20">
              <button 
                onClick={goToPrevChapter}
                disabled={selectedChapter <= 1}
                className="btn-gold-outline text-xs py-2 px-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ← Previous Chapter
              </button>
              <button 
                onClick={goToNextChapter}
                disabled={!currentBook || selectedChapter >= currentBook.chapters}
                className="btn-gold-outline text-xs py-2 px-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next Chapter →
              </button>
            </div>
          </div>
        </div>
        
        {/* Bible Overview */}
        <div className="px-6 lg:px-[8vw] mt-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="verse-card text-center">
              <h4 className="text-gold font-heading text-lg mb-2">Old Testament</h4>
              <p className="text-warm-white/70 text-sm">39 Books • Law, History, Poetry, Prophets</p>
            </div>
            <div className="verse-card text-center">
              <h4 className="text-gold font-heading text-lg mb-2">New Testament</h4>
              <p className="text-warm-white/70 text-sm">27 Books • Gospels, Acts, Epistles, Revelation</p>
            </div>
            <div className="verse-card text-center">
              <h4 className="text-gold font-heading text-lg mb-2">Total Chapters</h4>
              <p className="text-warm-white/70 text-sm">1,189 Chapters • God's Complete Word</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Worship */}
      <section ref={worshipRef} className="section-pinned z-[60]">
        <div className="absolute inset-0">
          <img 
            src="/worship_hands.jpg" 
            alt="Worship"
            className="w-full h-full object-cover"
          />
          <div className="gradient-overlay-center absolute inset-0 bg-[#0B0F1C]/50" />
          <div className="vignette" />
        </div>
        
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <h2 className="worship-headline text-4xl md:text-5xl lg:text-6xl font-heading text-warm-white uppercase tracking-widest mb-6">
            Worship
          </h2>
          <div className="hairline w-24 mb-8 mx-auto" />
          <p className="worship-subheadline text-lg md:text-xl text-warm-white/85 font-body leading-relaxed max-w-xl">
            In spirit and in truth—our lives, our praise, our obedience.
          </p>
        </div>
      </section>

      {/* Section 7: Faith */}
      <section ref={faithRef} className="section-pinned z-[70]">
        <div className="absolute inset-0">
          <img 
            src="/bible_closeup.jpg" 
            alt="Bible closeup"
            className="w-full h-full object-cover"
          />
          <div className="gradient-overlay absolute inset-0" />
          <div className="vignette" />
        </div>
        
        <div className="relative z-10 h-full flex items-center px-6 lg:px-[8vw]">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
            <div>
              <h2 className="faith-headline text-3xl md:text-4xl lg:text-5xl font-heading text-warm-white uppercase tracking-widest mb-8">
                Faith
              </h2>
              <div className="hairline w-24 mb-8" />
              <p className="faith-body text-lg text-warm-white/85 font-body leading-relaxed max-w-lg">
                Faith comes by hearing, and hearing by the word of God. We walk by faith, not by sight—anchored in every promise.
              </p>
            </div>
            
            <div className="faith-card verse-card ml-auto max-w-md">
              <Scroll className="text-gold mb-4" size={32} />
              <p className="text-warm-white text-lg font-serif italic leading-relaxed mb-4">
                "But without faith it is impossible to please Him, for he who comes to God must believe that He is, and that He is a rewarder of those who diligently seek Him."
              </p>
              <p className="text-gold text-sm tracking-wider">— Hebrews 11:6 (NKJV)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Prayer */}
      <section ref={prayerRef} className="section-pinned z-[80]">
        <div className="absolute inset-0">
          <img 
            src="/prayer_hands.jpg" 
            alt="Prayer"
            className="w-full h-full object-cover"
          />
          <div className="gradient-overlay-center absolute inset-0 bg-[#0B0F1C]/50" />
          <div className="vignette" />
        </div>
        
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <h2 className="prayer-headline text-4xl md:text-5xl lg:text-6xl font-heading text-warm-white uppercase tracking-widest mb-6">
            Prayer
          </h2>
          <div className="hairline w-24 mb-8 mx-auto" />
          <p className="prayer-subheadline text-lg md:text-xl text-warm-white/85 font-body leading-relaxed max-w-xl mb-10">
            Draw near to God and He will draw near to you. Pray without ceasing.
          </p>
          <div className="prayer-cta flex flex-wrap gap-4 justify-center">
            <button 
              onClick={() => scrollToSection(contactRef)}
              className="btn-gold"
            >
              Request Prayer
            </button>
            <a 
              href="mailto:kennethacheampong77@gmail.com"
              className="btn-gold-outline flex items-center gap-2"
            >
              <Mail size={16} /> kennethacheampong77@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* Section 9: Contact / Footer */}
      <section ref={contactRef} className="relative z-[90] bg-[#0B0F1C] min-h-screen">
        <div className="contact-content px-6 lg:px-[8vw] py-20">
          <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* Left Column - Contact Info */}
            <div>
              <h2 className="text-3xl md:text-4xl font-heading text-warm-white uppercase tracking-widest mb-8">
                Contact
              </h2>
              <div className="hairline w-24 mb-8" />
              <p className="text-warm-white/80 font-body leading-relaxed mb-10">
                For speaking invitations, prayer requests, or partnership inquiries, please reach out.
              </p>
              
              <div className="space-y-6">
                <a 
                  href="mailto:kennethacheampong77@gmail.com"
                  className="flex items-center gap-4 text-warm-white/80 hover:text-gold transition-colors"
                >
                  <Mail className="text-gold" size={20} />
                  <span>kennethacheampong77@gmail.com</span>
                </a>
                <a 
                  href="tel:+233548699438"
                  className="flex items-center gap-4 text-warm-white/80 hover:text-gold transition-colors"
                >
                  <Phone className="text-gold" size={20} />
                  <span>+233 54 869 9438</span>
                </a>
                <a 
                  href="https://tiktok.com/@kennethacheampong77"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-warm-white/80 hover:text-gold transition-colors"
                >
                  <svg className="text-gold" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                  <span>@kennethacheampong77</span>
                </a>
              </div>
            </div>
            
            {/* Right Column - Form */}
            <div className="verse-card">
              <h3 className="text-gold font-heading text-lg mb-6 uppercase tracking-wider">Send a Message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <input 
                    type="text"
                    placeholder="Your Name"
                    className="w-full bg-[#0B0F1C] border border-gold/40 text-warm-white px-4 py-3 font-body focus:border-gold outline-none placeholder:text-warm-white/40"
                  />
                </div>
                <div>
                  <input 
                    type="email"
                    placeholder="Your Email"
                    className="w-full bg-[#0B0F1C] border border-gold/40 text-warm-white px-4 py-3 font-body focus:border-gold outline-none placeholder:text-warm-white/40"
                  />
                </div>
                <div>
                  <textarea 
                    placeholder="Your Message"
                    rows={4}
                    className="w-full bg-[#0B0F1C] border border-gold/40 text-warm-white px-4 py-3 font-body focus:border-gold outline-none placeholder:text-warm-white/40 resize-none"
                  />
                </div>
                <button type="submit" className="btn-gold w-full flex items-center justify-center gap-2">
                  <Send size={16} /> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
        
        {/* Footer Bottom */}
        <div className="border-t border-gold/20 px-6 lg:px-[8vw] py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-warm-white/50 text-sm">
              © 2026 Pastor Kenneth Acheampong. All rights reserved.
            </p>
            <button 
              onClick={() => scrollToSection(bibleReaderRef)}
              className="text-gold/70 hover:text-gold text-sm flex items-center gap-2 transition-colors"
            >
              <BookOpen size={14} /> NKJV Bible Reader
            </button>
          </div>
        </div>
        
        {/* Footer Verse */}
        <div className="px-6 lg:px-[8vw] pb-12 text-center">
          <p className="text-warm-white/40 font-serif italic text-sm">
            "Therefore, whether you eat or drink, or whatever you do, do all to the glory of God." — 1 Corinthians 10:31
          </p>
        </div>
      </section>
    </div>
  );
}

export default App;
