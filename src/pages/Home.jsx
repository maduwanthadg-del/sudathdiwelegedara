import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Sparkles, Radio, Award, PlayCircle } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-stone-50 bg-grid-pattern text-stone-900 overflow-x-hidden">
      
      {/* ================= 1. NAVBAR ================= */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200/70">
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
            <a href="#timetable" className="hover:text-amber-800 transition">කාලසටහන</a>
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:py-16 flex-grow flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          
          {/* Left Content (7 Columns) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Small Top Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              6 සිට 11 ශ්‍රේණිය දක්වා සිංහල භාෂාව හා සාහිත්‍යය
            </div>

            {/* Main Theme Heading */}
            <h1 className="font-sinhala-serif text-5xl sm:text-6xl lg:text-7xl font-extrabold text-stone-900 leading-[1.15]">
              බස හදන <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-rose-900">
                සොඳුරු තැන
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-stone-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              විභාගයට පමණක් සීමා නොවී, සාහිත්‍යයේ ගැඹුරු රසය විඳිමින් නිවැරදි ව්‍යාකරණ සහ විචාර කලාව ප්‍රගුණ කරන දිවයිනේ ප්‍රමුඛතම Online සිංහල පන්තිය.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link 
                to="/register" 
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-700 to-rose-900 text-white font-bold text-base shadow-lg shadow-amber-900/20 hover:scale-[1.02] transition flex items-center justify-center gap-2"
              >
                පන්තියට එක්වන්න <ArrowRight className="w-5 h-5" />
              </Link>
              <a 
                href="#free-lessons" 
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white border border-stone-300 text-stone-800 font-bold text-base hover:bg-stone-100 transition flex items-center justify-center gap-2 shadow-sm"
              >
                <PlayCircle className="w-5 h-5 text-amber-700" /> නොමිලේ පාඩම් බලන්න
              </a>
            </div>

            {/* Stats Box (අර රූපයේ වගේ Stats 4ක්) */}
            <div className="pt-6">
              <div className="bg-white/90 backdrop-blur border border-stone-200/80 rounded-2xl p-5 shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-200">
                <div className="px-2">
                  <span className="text-[11px] font-bold text-amber-800 uppercase">ප්‍රතිඵල</span>
                  <p className="text-2xl font-extrabold text-stone-900 mt-0.5">95%+</p>
                  <p className="text-xs text-stone-500">A සහ B සාමාර්ථ</p>
                </div>
                <div className="px-3 pt-3 sm:pt-0">
                  <span className="text-[11px] font-bold text-amber-800 uppercase">ශ්‍රේණි</span>
                  <p className="text-2xl font-extrabold text-stone-900 mt-0.5">6 - 11</p>
                  <p className="text-xs text-stone-500">සිංහල විෂය නිර්දේශය</p>
                </div>
                <div className="px-3 pt-3 sm:pt-0">
                  <span className="text-[11px] font-bold text-amber-800 uppercase">විශේෂාංග</span>
                  <p className="text-2xl font-extrabold text-stone-900 mt-0.5">100%</p>
                  <p className="text-xs text-stone-500">රසාස්වාද හා විචාර</p>
                </div>
                <div className="px-3 pt-3 sm:pt-0">
                  <span className="text-[11px] font-bold text-amber-800 uppercase">පන්ති මාධ්‍ය</span>
                  <p className="text-2xl font-extrabold text-stone-900 mt-0.5">Live</p>
                  <p className="text-xs text-stone-500">Zoom + Tute තැපැල්</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Content - Sir's Photo & Floating Badges (5 Columns) */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Soft Glow Behind Photo */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-tr from-amber-300/40 to-rose-300/30 rounded-full blur-3xl -z-10"></div>

            {/* Floating Badge 1 (Top Left) */}
            <div className="absolute top-6 left-2 sm:left-4 z-20 bg-white/95 backdrop-blur px-4 py-2.5 rounded-2xl shadow-lg border border-stone-100 flex items-center gap-3 animate-bounce" style={{ animationDuration: '4s' }}>
              <div className="w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-stone-900">සාහිත්‍ය හා රසාස්වාද</p>
                <p className="text-[11px] text-stone-500">විශේෂ පුහුණු පාඨමාලා</p>
              </div>
            </div>

            {/* Sir's Photo Container */}
            <div className="relative z-10 w-full max-w-md flex justify-center">
              <img 
                src="sir_photo.jpg" 
                alt="සිංහල දේශකතුමා" 
                className="w-full h-auto object-contain drop-shadow-2xl rounded-b-3xl"
                onError={(e) => {
                  // Photo එක දානකම් පේන Placeholder එක
                  e.target.src = sirPhotoPlaceholder;
                }}
              />
            </div>

            {/* Floating Badge 2 (Bottom Right) */}
            <div className="absolute bottom-6 right-2 sm:right-4 z-20 bg-white/95 backdrop-blur px-4 py-2.5 rounded-2xl shadow-lg border border-stone-100 flex items-center gap-2.5">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-600"></span>
              </span>
              <div>
                <p className="text-xs font-extrabold text-stone-900">Online + Physical</p>
                <p className="text-[10px] font-semibold text-stone-500 uppercase">දිවයින පුරා සජීවී පන්ති</p>
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* ================= 3. BOTTOM RUNNING TICKER ================= */}
      <div className="bg-white border-t border-stone-200 py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-sm font-bold text-stone-700">
          <span>✦ O/L සිංහල සාහිත්‍ය සංග්‍රහය</span>
          <span>✦ කාව්‍ය හා ගීත රසාස්වාදය</span>
          <span>✦ නිවසටම Tutes තැපැල් කිරීම</span>
          <span>✦ මාසික ආදර්ශ ප්‍රශ්න පත්‍ර හා විචාර</span>
          <span>✦ 6 - 11 ශ්‍රේණි සිංහල Online පන්ති</span>
          <span>✦ නොමිලේ පැවැත්වෙන සම්මන්ත්‍රණ</span>
          {/* Repeat for smooth infinite loop */}
          <span>✦ O/L සිංහල සාහිත්‍ය සංග්‍රහය</span>
          <span>✦ කාව්‍ය හා ගීත රසාස්වාදය</span>
          <span>✦ නිවසටම Tutes තැපැල් කිරීම</span>
          <span>✦ මාසික ආදර්ශ ප්‍රශ්න පත්‍ර හා විචාර</span>
        </div>
      </div>

    </div>
  );
}