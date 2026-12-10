import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Award, PlayCircle, Quote } from 'lucide-react';

// පත්තරේ සඳහන් A9 සාමාර්ථ ලැබූ සිසුන්ගේ අදහස්
const studentTestimonials = [
  {
    name: "නෙත්මි දිමාශි",
    school: "රත්නාවලී බාලිකා විද්‍යාලය, ගම්පහ",
    index: "70874107",
    result: "A9",
    quote: "මම සර්ගේ පන්තියට පැමිණියේ 10 ශ්‍රේණියේදී. සිංහල විෂය, විශේෂයෙන්ම සාහිත්‍යය, විචාර ලිවීම මට එතරම් තේරුණේ නැහැ. විචාරයක් දිගහැරවීම මම ඉගෙන ගත්තේ සර්ගෙන්. සර් පන්තියේදී ඒ සියල්ලම අවශ්‍ය ප්‍රමාණයට කට පාඩම් කරවන නිසා පාසල් පෙළ පොතත් එක්කම පන්තියේ පොත් ලියපු නිසා මට කිසි දවසක විචාර වලට ලකුණු අඩු වුණේ නැහැ."
  },
  {
    name: "ගයනි සංජුලා මධුෂි",
    school: "බණ්ඩාරනායක මධ්‍ය විද්‍යාලය, වේයන්ගොඩ",
    index: "70566089",
    result: "A9",
    quote: "මම සර්ගේ සිංහල පන්තියට එනකන් සිංහල වලට යන්න ඕනේ කියලා මට හිතුණේ නැහැ. ඒත් පන්තියට ආව මුල් දවසෙම මට විචාරයක් ලියෙව්වා. මම හිතුවා මම අල්ලලා ඉන්නේ හරිම තැනට කියලා. මේ වෙනකොට පාසලේ පළමුවෙනි වාරයේ අවසන් වෙලා තිබුණේ. ඒත් මට විචාරයක් ලියන්න හැකියාවක් තිබුණේ නැහැ. මම විචාර කියන්නේ මොකක්ද කියලා ඉගෙන ගත්තේ සර්ගෙන්."
  },
  {
    name: "ගෞරී හර්ෂණී",
    school: "රත්නාවලී බාලිකා විද්‍යාලය, ගම්පහ",
    index: "70873585",
    result: "A9",
    quote: "ගොඩක් දෙනෙක් පන්ති යනකොට ගෙදරින් පවා මට කිව්වේ සිංහල පන්ති යන්න අවශ්‍ය නැහැ කියලා. එහෙත් පාසලෙන් ලැබෙන දැනුම ප්‍රමාණය නමුත් වැඩි කරගන්න මට ඕන කළා. මම සිංහල පන්තියට ආවේ එහෙම හිතාගෙනයි. සිංහල වලට එතරම් ලොකු ඉතිහාසයක් ළමයි අකමැති වන සාහිත්‍යය සර් ඉතා සරල ප්‍රවේශයෙන් අපට කරලා දුන්නා. සර් සෑම ළමයෙක් ගාවටම ගිහිල්ලා ප්‍රශ්න අහනවා."
  },
  {
    name: "ඉමේෂා සෙව්වන්දි",
    school: "යශෝධරා දේවි බාලිකා විද්‍යාලය, ගම්පහ",
    index: "7052764",
    result: "A9",
    quote: "මම සිංහල පන්තියට වීර, කරුණ චරිතයක් නෙමෙයි. ගොඩාක් කැමති සර් පන්තියට කියලා දෙන උපදෙස් අහන්න. මම විතරක් නෙවෙයි පන්තියේ හිටපු ගොඩාක් ළමයි සිංහල පන්තිය නිසා ජීවිතය වෙනස් කරගත්ත බව කිව්වා. ඇත්තටම මේ සාහිත්‍යයේ එන හැම සිදුවීමක්ම සර් ලස්සනට ජීවිතය හා සම්බන්ධ කළා."
  }
];

export default function Home() {
  // Live Animation Step State (0 -> 1 -> 2 -> 3)
  const [animStep, setAnimStep] = useState(0);

  useEffect(() => {
    const runSequence = () => {
      setAnimStep(0);
      setTimeout(() => setAnimStep(1), 200);
      setTimeout(() => setAnimStep(2), 700);
      setTimeout(() => setAnimStep(3), 1200);
    };

    runSequence();
    // තත්පර 7කට වරක් නැවතත් Live animation එක repeat වේ
    const interval = setInterval(runSequence, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-stone-50 text-stone-900 overflow-x-hidden relative">
      
      {/* ================= HD SINHALA CALLIGRAPHY SVG BACKGROUND ================= */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.05] z-0 overflow-hidden">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="sinhala-letters" width="240" height="240" patternUnits="userSpaceOnUse">
              <text x="20" y="55" fontSize="48" fontFamily="Abhaya Libre, serif" fill="#78350f" transform="rotate(-15 20 55)">අ</text>
              <text x="130" y="45" fontSize="42" fontFamily="Abhaya Libre, serif" fill="#881337" transform="rotate(12 130 45)">බ</text>
              <text x="75" y="120" fontSize="52" fontFamily="Abhaya Libre, serif" fill="#78350f" transform="rotate(8 75 120)">ස</text>
              <text x="180" y="135" fontSize="44" fontFamily="Abhaya Libre, serif" fill="#881337" transform="rotate(-20 180 135)">ර</text>
              <text x="25" y="200" fontSize="46" fontFamily="Abhaya Libre, serif" fill="#881337" transform="rotate(18 25 200)">ක</text>
              <text x="135" y="210" fontSize="50" fontFamily="Abhaya Libre, serif" fill="#78350f" transform="rotate(-10 135 210)">ළ</text>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#sinhala-letters)" />
        </svg>
      </div>

      {/* ================= 1. NAVBAR ================= */}
      <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-700 to-rose-900 flex items-center justify-center text-white font-bold text-xl shadow-md">
              බස
            </div>
            <div>
              <span className="block font-extrabold text-lg text-stone-900 leading-tight">
                බස හදන තැන
              </span>
              <span className="block text-[11px] font-medium text-amber-800 tracking-wide">
                සිංහල සාහිත්‍යය සහ රසාස්වාදය
              </span>
            </div>
          </Link>

          {/* Navigation Links (සිංහලෙන්) */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-stone-600">
            <a href="#courses" className="hover:text-amber-800 transition">පාඨමාලා</a>
            <a href="#rasaswadaya" className="hover:text-amber-800 transition">රසාස්වාද එකතුව</a>
            <a href="#free-lessons" className="hover:text-amber-800 transition">නොමිලේ පාඩම්</a>
            <a href="#results" className="hover:text-amber-800 transition">විශිෂ්ට ප්‍රතිඵල</a>
          </div>

          {/* Auth Buttons (English Technical Words) */}
          <div className="flex items-center gap-3">
            <Link 
              to="/login" 
              className="px-4 py-2 text-sm font-semibold text-stone-700 hover:text-amber-800 transition"
            >
              Login
            </Link>
            <Link 
              to="/register" 
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-700 to-rose-900 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:opacity-95 transition flex items-center gap-1.5"
            >
              Register <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </nav>

      {/* ================= 2. HERO SECTION ================= */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:py-10 flex-grow flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center w-full">
          
          {/* Left Content (5 Columns) */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            
            {/* Small Top Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/90 border border-amber-300/70 text-amber-900 text-xs font-bold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              6 සිට 11 ශ්‍රේණිය දක්වා සිංහල භාෂාව හා සාහිත්‍යය
            </div>

            {/* Main Theme Heading */}
            <h1 className="font-sinhala-serif text-5xl sm:text-6xl lg:text-7xl font-extrabold text-stone-900 leading-[1.15]">
              බස හදන <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-rose-900">
                සොඳුරු නවාතැන..
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-stone-700 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              විභාගයට පමණක් සීමා නොවී, සාහිත්‍යයේ ගැඹුරු රසය විඳිමින් නිවැරදි ව්‍යාකරණ සහ විචාර කලාව ප්‍රගුණ කරන දිවයිනේ ප්‍රමුඛතම Online සිංහල පන්තිය.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link 
                to="/register" 
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-700 to-rose-900 text-white font-bold text-base shadow-lg shadow-amber-900/25 hover:scale-[1.02] transition flex items-center justify-center gap-2"
              >
                පන්තියට එක්වන්න <ArrowRight className="w-5 h-5" />
              </Link>
              <a 
                href="#free-lessons" 
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/95 border border-stone-300 text-stone-800 font-bold text-base hover:bg-stone-100 transition flex items-center justify-center gap-2 shadow-sm"
              >
                <PlayCircle className="w-5 h-5 text-amber-700" /> නොමිලේ පාඩම් බලන්න
              </a>
            </div>

            {/* Stats Box */}
            <div className="pt-4">
              <div className="bg-white/95 backdrop-blur border border-stone-200/90 rounded-2xl p-4 sm:p-5 shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-3 divide-y sm:divide-y-0 sm:divide-x divide-stone-200">
                <div className="px-1">
                  <span className="text-[11px] font-bold text-amber-800 uppercase">ප්‍රතිඵල</span>
                  <p className="text-2xl font-extrabold text-stone-900 mt-0.5">95%+</p>
                  <p className="text-[11px] text-stone-500">A සහ B සාමාර්ථ</p>
                </div>
                <div className="px-2 pt-3 sm:pt-0">
                  <span className="text-[11px] font-bold text-amber-800 uppercase">ශ්‍රේණි</span>
                  <p className="text-2xl font-extrabold text-stone-900 mt-0.5">6 - 11</p>
                  <p className="text-[11px] text-stone-500">සිංහල විෂය නිර්දේශය</p>
                </div>
                <div className="px-2 pt-3 sm:pt-0">
                  <span className="text-[11px] font-bold text-amber-800 uppercase">අත්දැකීම්</span>
                  <p className="text-2xl font-extrabold text-stone-900 mt-0.5">20+</p>
                  <p className="text-[11px] text-stone-500">වසරක ගුරු දිවිය</p>
                </div>
                <div className="px-2 pt-3 sm:pt-0">
                  <span className="text-[11px] font-bold text-amber-800 uppercase">පන්ති මාධ්‍ය</span>
                  <p className="text-2xl font-extrabold text-stone-900 mt-0.5">Live</p>
                  <p className="text-[11px] text-stone-500">Zoom + Tute තැපැල්</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Content - Sir's Photo & Box-free Serif Typography (7 Columns) */}
          <div className="lg:col-span-7 relative flex flex-col sm:flex-row justify-center items-center mt-8 lg:mt-0">
            
            {/* Soft Warm Glow Behind Sir */}
            <div className="absolute w-96 h-96 sm:w-[460px] sm:h-[460px] bg-gradient-to-tr from-amber-400/30 via-rose-400/20 to-amber-200/25 rounded-full blur-3xl -z-10"></div>

            {/* Decorative Arch Frame */}
            <div className="absolute left-6 sm:left-10 right-36 sm:right-52 bottom-6 top-16 bg-gradient-to-b from-amber-100/65 via-amber-50/35 to-transparent rounded-t-full border-t border-x border-amber-300/40 -z-10"></div>

            {/* Floating Badge 1 (Top Left) */}
            <div className="hidden sm:flex absolute top-2 left-0 z-20 bg-white/95 backdrop-blur px-3.5 py-2 rounded-2xl shadow-md border border-amber-100 items-center gap-2.5 animate-bounce" style={{ animationDuration: '4s' }}>
              <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-stone-900">සාහිත්‍ය හා රසාස්වාද</p>
                <p className="text-[10px] text-stone-500">විශේෂ පුහුණු පාඨමාලා</p>
              </div>
            </div>

            {/* Sir's Photo Container */}
            <div className="relative z-10 w-full max-w-xl flex justify-center overflow-hidden rounded-b-3xl">
              <img 
                src="/sir-photo.png" 
                alt="බස හදන තැන - සිංහල දේශකතුමා" 
                className="w-full h-auto object-contain drop-shadow-[0_24px_30px_rgba(120,53,15,0.28)] scale-[1.16] lg:scale-[1.20] origin-bottom -translate-x-4 sm:-translate-x-20"
                style={{
                  clipPath: 'inset(0 7% 2% 0)',
                  maskImage: 'linear-gradient(to bottom, black 86%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 86%, transparent 100%)'
                }}
              />
            </div>

            {/* Box-Free Editorial Serif Typography with Guaranteed React Live Animation */}
            <div className="relative sm:absolute top-0 sm:top-2 right-0 sm:-right-12 z-20 max-w-[260px] sm:max-w-[275px] text-center sm:text-left mt-4 sm:mt-0 border-l-0 sm:border-l-4 border-amber-700/80 sm:pl-4">
              
              {/* Line 1 */}
              <p 
                className={`font-sinhala-serif text-2xl sm:text-[26px] font-extrabold text-stone-900 leading-snug transition-all duration-700 ease-out ${
                  animStep >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                වසර{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-rose-900 animate-pulse">
                  20කට වැඩි
                </span>{' '}
                ගුරු අත්දැකීම්,
              </p>

              {/* Line 2 */}
              <p 
                className={`font-sinhala-serif text-lg sm:text-xl font-bold text-stone-700 leading-snug mt-1 transition-all duration-700 ease-out ${
                  animStep >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                සහ විෂයයේ මනා අවබෝධය සමඟ
              </p>

              {/* Line 3 */}
              <p 
                className={`font-sinhala-serif text-xl sm:text-2xl font-extrabold text-rose-900 leading-snug mt-1 transition-all duration-700 ease-out ${
                  animStep >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                සිසුන් දස දහස් ගණනින් අධ්‍යාපනයෙන් ඔසවා තබන අපේ පන්තිය.
              </p>

            </div>

            {/* Floating Badge 2 (Bottom Right) */}
            <div className="absolute bottom-6 right-2 sm:right-6 z-20 bg-white/95 backdrop-blur px-4 py-2.5 rounded-2xl shadow-lg border border-rose-100 flex items-center gap-2.5">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-700"></span>
              </span>
              <div>
                <p className="text-xs font-extrabold text-stone-900">Online + Physical</p>
                <p className="text-[10px] font-semibold text-stone-500 uppercase">දිවයින පුරා සජීවී පන්ති</p>
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* ================= 3. LIVE STUDENT RESULTS & TESTIMONIALS MARQUEE ================= */}
      <section id="results" className="relative z-10 bg-gradient-to-b from-white/90 to-amber-50/80 backdrop-blur border-t border-stone-200/80 py-8 overflow-hidden">
        
        {/* Section Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-rose-800 uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping"></span>
              විශිෂ්ට ප්‍රතිඵල සහ සිසු අදහස්
            </span>
            <h2 className="font-sinhala-serif text-2xl sm:text-3xl font-extrabold text-stone-900 mt-0.5">
             ජීවිත ජයගත්... <span className="text-amber-800">A9 සාමාර්ථ ලැබූ දරුවන්ගේ හඬ</span>
            </h2>
          </div>
          <p className="text-xs text-stone-500 font-medium">
            * කියවීමට කාඩ්පත මතට Mouse යොමු කරන්න
          </p>
        </div>

        {/* Live Scrolling Cards */}
        <div className="relative w-full overflow-hidden py-2">
          <div className="animate-marquee flex items-stretch gap-6 px-4">
            {[...studentTestimonials, ...studentTestimonials].map((student, idx) => (
              <div 
                key={idx} 
                className="w-[340px] sm:w-[400px] shrink-0 bg-white rounded-2xl p-5 shadow-md border border-amber-200/70 hover:border-amber-500 hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar: Student Info & A9 Badge */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-700 to-rose-900 text-white font-extrabold flex items-center justify-center text-base shrink-0 shadow-xs">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-sm text-stone-900">{student.name}</h3>
                        <p className="text-[11px] font-medium text-stone-500 line-clamp-1">{student.school}</p>
                        <p className="text-[10px] font-semibold text-amber-800">විභාග අංකය: {student.index}</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-900 font-black text-sm border border-rose-200 shrink-0">
                      {student.result}
                    </span>
                  </div>

                  {/* Quote */}
                  <div className="relative text-xs sm:text-[13px] text-stone-700 leading-relaxed bg-stone-50/80 p-3.5 rounded-xl border border-stone-100">
                    <Quote className="w-4 h-4 text-amber-600/40 mb-1" />
                    <p>{student.quote}</p>
                  </div>
                </div>

                {/* Bottom Tag */}
                <div className="mt-3 pt-2 border-t border-stone-100 flex items-center justify-between text-[11px] font-bold text-amber-800">
                  <span>සිංහල සාහිත්‍යය - 'A' සාමාර්ථය</span>
                  <span>✦ බස හදන තැන</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>

    </div>
  );
}