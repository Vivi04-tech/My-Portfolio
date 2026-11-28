function EditorHero() {
  const specialties = ["Video Editing", "Visual Storytelling", "Motion Design"];

  return (
    <section
      id="editor-hero"
      className="editor-hero relative min-h-[calc(100vh-90px)] px-6 lg:px-12 py-12 lg:py-8 flex items-center overflow-hidden"
    >
      <style>{`
        @keyframes imageFloat {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(var(--rotation)); }
          50% { transform: translate3d(0, -13px, 0) rotate(calc(var(--rotation) + 2deg)); }
        }

        @keyframes imageFloatReverse {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(var(--rotation)); }
          50% { transform: translate3d(0, 12px, 0) rotate(calc(var(--rotation) - 2deg)); }
        }

        @keyframes glowPulse {
          0%, 100% { opacity: .35; transform: scale(1); }
          50% { opacity: .7; transform: scale(1.12); }
        }

        @keyframes orbit {
          0% { transform: rotate(0deg) translateX(9px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(9px) rotate(-360deg); }
        }

        @keyframes revealUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .editor-float {
          animation: imageFloat 7s ease-in-out infinite;
        }

        .editor-float-reverse {
          animation: imageFloatReverse 8s ease-in-out infinite;
        }

        .editor-main-image {
          animation: imageFloat 9s ease-in-out infinite;
        }

        .editor-glow {
          animation: glowPulse 6s ease-in-out infinite;
        }

        .editor-orbit {
          animation: orbit 12s linear infinite;
        }

        .editor-reveal {
          animation: revealUp .8s ease both;
        }

        .editor-reveal-2 { animation-delay: .12s; }
        .editor-reveal-3 { animation-delay: .24s; }
        .editor-reveal-4 { animation-delay: .36s; }

        @media (prefers-reduced-motion: reduce) {
          .editor-float,
          .editor-float-reverse,
          .editor-main-image,
          .editor-glow,
          .editor-orbit,
          .editor-reveal {
            animation: none !important;
          }
        }
      `}</style>

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-6">
        {/* LEFT SIDE */}
        <div className="relative z-20 order-2 lg:order-1">
          <p className="editor-reveal text-purple-400 text-xs md:text-sm font-semibold tracking-[0.3em] mb-5">
            CREATIVE VIDEO EDITOR
          </p>

          <h2 className="editor-reveal editor-reveal-2 text-5xl md:text-6xl lg:text-[76px] font-bold leading-[1.05] tracking-tight">
            Bringing
            <br />
            Stories To
            <br />
            <span className="bg-gradient-to-r from-purple-300 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Life.
            </span>
          </h2>

          <p className="editor-reveal editor-reveal-3 text-gray-300/80 text-sm md:text-base leading-8 max-w-lg mt-6">
            I'm Vivian, a video editor and visual creator passionate about
            transforming ideas into captivating visual experiences.
          </p>

          {/* SPECIALTIES */}
          <div className="editor-reveal editor-reveal-3 flex flex-wrap gap-2 mt-5">
            {specialties.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full text-xs text-gray-200 border border-white/10 bg-white/[0.05] backdrop-blur-xl hover:border-purple-400/50 hover:bg-purple-500/10 transition-all duration-300"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* ACTION BUTTONS */}
          <div className="editor-reveal editor-reveal-4 flex flex-wrap gap-3 mt-8">
            {/* <a
              href="#showreel"
              className="group min-w-[155px] text-center px-6 py-3 rounded-full bg-purple-600 text-white text-sm font-semibold hover:bg-purple-500 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(147,51,234,0.3)] transition-all duration-300"
            >
              Watch Showreel
              <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </a> */}

            <a
              href="#works"
              className="group min-w-[155px] text-center px-6 py-3 rounded-full border border-white/20 bg-white/[0.055] text-white text-sm font-semibold hover:border-purple-400 hover:bg-purple-500/10 hover:-translate-y-1 transition-all duration-300"
            >
              Explore My Work
              <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="editor-reveal editor-reveal-4 flex items-center gap-5 mt-8 text-gray-400 text-sm">
            <a
              href="#contact"
              className="hover:text-purple-400 transition-colors"
            >
              Instagram
            </a>
            <span className="text-white/20">/</span>
            <a
              href="#contact"
              className="hover:text-purple-400 transition-colors"
            >
              TikTok
            </a>
            <span className="text-white/20">/</span>
            <a
              href="https://www.youtube.com/@Editz_with_viv"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition-colors"
            >
              YouTube ↗
            </a>
          </div>
        </div>

        {/* RIGHT SIDE - ANIMATED IMAGE COMPOSITION */}
        <div className="relative order-1 lg:order-2 w-full max-w-[600px] mx-auto h-[430px] sm:h-[500px] md:h-[560px] lg:translate-x-3">
          {/* AMBIENT GLOW */}
          <div className="editor-glow absolute inset-[12%] rounded-full bg-purple-600/25 blur-[100px] pointer-events-none" />
          <div className="absolute top-[20%] right-[12%] w-40 h-40 rounded-full bg-blue-500/10 blur-[70px]" />

          {/* DECORATIVE RINGS */}
          <div className="absolute top-[8%] left-[12%] w-[75%] aspect-square rounded-full border border-purple-400/15" />
          <div className="absolute top-[13%] left-[17%] w-[65%] aspect-square rounded-full border border-white/[0.06]" />

          {/* MAIN IMAGE */}
          <div
            className="editor-main-image absolute top-[5%] left-[9%] w-[78%] h-[88%] rounded-[28px] overflow-hidden border border-white/20 shadow-[0_25px_90px_rgba(0,0,0,0.55)] z-10"
            style={{ "--rotation": "-3deg" }}
          >
            <img
              src="/editor-main.jpg"
              alt="Featured video editing project"
              className="w-full h-full object-cover scale-105 transition-transform duration-[1200ms] hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/15" />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-950/10 to-transparent" />

            <div className="absolute bottom-7 left-7">
              <p className="text-white/70 text-[10px] tracking-[0.3em] mb-2">
                CREATIVE PORTFOLIO
              </p>
              <p className="text-white font-bold text-2xl md:text-3xl tracking-tight">
                Visual Stories.
              </p>
              <div className="w-12 h-[2px] bg-purple-400 mt-3" />
            </div>
          </div>

          {/* FLOATING IMAGE 1 */}
          <div
            className="editor-float absolute top-0 right-0 w-[34%] h-[155px] md:h-[180px] rounded-2xl overflow-hidden border border-white/25 shadow-[0_15px_45px_rgba(0,0,0,0.5)] z-20"
            style={{ "--rotation": "8deg", animationDelay: ".5s" }}
          >
            <img
              src="/editor-frame-1.jpg"
              alt="Creative editing preview one"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-950/30 to-transparent" />
          </div>

          {/* FLOATING IMAGE 2 */}
          <div
            className="editor-float-reverse absolute bottom-[22%] left-[-2%] w-[35%] h-[135px] md:h-[160px] rounded-2xl overflow-hidden border border-white/25 shadow-[0_15px_45px_rgba(0,0,0,0.5)] z-20"
            style={{ "--rotation": "7deg", animationDelay: "1s" }}
          >
            <img
              src="/editor-frame-2.jpg"
              alt="Creative editing preview two"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
            />
          </div>

          {/* FLOATING IMAGE 3 */}
          <div
            className="editor-float absolute bottom-[30%] right-[-1%] w-[25%] h-[105px] md:h-[125px] rounded-2xl overflow-hidden border border-white/25 shadow-[0_15px_45px_rgba(0,0,0,0.5)] z-20"
            style={{ "--rotation": "-8deg", animationDelay: "1.8s" }}
          >
            <img
              src="/editor-frame-3.jpg"
              alt="Creative editing preview three"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
            />
          </div>

          {/* FLOATING CREATIVE CARD */}
          <div className="absolute bottom-[12%] right-[8%] z-30 rounded-2xl border border-white/15 bg-[#201c2b]/90 backdrop-blur-xl px-4 py-3 shadow-xl hover:-translate-y-2 hover:border-purple-400/40 transition-all duration-500">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-300 text-lg">
                ✦
              </div>
              <div>
                <p className="text-white text-xs font-semibold">
                  Creative Editing
                </p>
                <p className="text-gray-400 text-[10px] mt-1">
                  Ideas into visuals
                </p>
              </div>
            </div>
          </div>

          {/* ORBITING ACCENT */}
          <div className="editor-orbit absolute top-[15%] left-[5%] w-3 h-3 rounded-full bg-purple-300 shadow-[0_0_25px_rgba(168,85,247,0.9)] z-30" />

          {/* SMALL DECORATIVE ACCENTS */}
          <div className="absolute bottom-[16%] right-[13%] w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_20px_rgba(96,165,250,0.8)] z-30" />
          <div className="absolute top-[45%] left-[2%] w-1.5 h-1.5 rounded-full bg-purple-300/70" />
          <div className="absolute bottom-[5%] right-[42%] w-2 h-2 rounded-full bg-white/50 blur-[1px]" />

          {/* SMALL LABEL */}
          <div className="absolute top-[48%] left-[-2%] hidden sm:flex items-center gap-2 z-30 -rotate-90 origin-left">
            <span className="w-8 h-px bg-purple-400" />
            <span className="text-[9px] tracking-[0.3em] text-purple-200/70">
              VISUAL CREATION
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EditorHero;
