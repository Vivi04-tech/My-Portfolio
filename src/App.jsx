import { useState } from "react";
import TechGridBackground from "./Background";
import ScrollReveal from "./ScrollReveal";

import DeveloperAbout from "./Sections/developer/DeveloperAbout";
import DeveloperSkills from "./Sections/developer/DeveloperSkills";
import DeveloperJourney from "./Sections/developer/DeveloperJourney";
import DeveloperProjects from "./Sections/developer/DeveloperProjects";
import DeveloperContact from "./Sections/developer/DeveloperContact";

import EditorHero from "./Sections/editor/EditorHero";
// import EditorShowreel from "./Sections/editor/EditorShowreel";
import EditorWorks from "./Sections/editor/EditorWorks";
import EditorAbout from "./Sections/editor/EditorAbout";
import EditorContact from "./Sections/editor/EditorContact";

function App() {
  const [mode, setMode] = useState("editor");
  const [glow, setGlow] = useState({ x: 50, y: 35 });
  const [activeButton, setActiveButton] = useState("");

  const isEditor = mode === "editor";

  const handlePointerMove = (event) => {
    if (event.pointerType === "touch") return;

    const x = (event.clientX / window.innerWidth) * 100;
    const y = (event.clientY / window.innerHeight) * 100;

    setGlow({ x, y });
  };

  const profile = {
    editor: {
      label: "VIDEO EDITOR",
      title: "Video Editor & Visual Creator",
      description:
        "I transform ideas into engaging visual stories through creative video editing, motion design and digital storytelling.",
      primary: "Watch Showreel",
      secondary: "View My Work",
    },

    developer: {
      label: "IT GRADUATE",
      title: "Information Technology Graduate",
      description:
        "I build digital solutions and explore technology through software development, system design and innovative problem-solving.",
      primary: "Explore Projects",
      secondary: "Download CV",
    },
  };

  const current = profile[mode];

  const navigation = ["Home", "About", "Journey", "Projects", "Contact"];

  return (
    <main
      onPointerMove={handlePointerMove}
      className="relative min-h-screen overflow-hidden bg-[#15141B] text-white"
    >
      <TechGridBackground isEditor={isEditor} />

      <div className="relative z-10">
        {/* ================= NAVIGATION ================= */}

        <nav className="max-w-7xl mx-auto px-6 lg:px-12 py-7 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="text-2xl font-bold tracking-wider">
            V<span className="text-purple-400">.</span>
          </a>

          {/* Main navigation */}
          <div
            className="
              hidden md:flex items-center gap-2
              rounded-full p-2
              border border-white/10
              bg-white/[0.045]
              backdrop-blur-xl
              shadow-[0_5px_25px_rgba(0,0,0,0.15)]
            "
          >
            {navigation.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="
                  rounded-full px-5 py-2.5
                  text-sm font-medium text-gray-300
                  border border-transparent
                  bg-transparent
                  hover:bg-purple-600
                  hover:border-purple-400/50
                  hover:text-white
                  hover:shadow-[0_4px_15px_rgba(147,51,234,0.3)]
                  hover:-translate-y-0.5
                  active:scale-95
                  transition-all duration-300 ease-out
                "
              >
                {item}
              </a>
            ))}
          </div>

          {/* Let's Talk */}
          <a
            href="#contact"
            className="
              rounded-full px-6 py-3
              text-sm font-semibold text-white
              border border-purple-400/40
              bg-purple-600/80
              hover:bg-purple-500
              hover:border-purple-300
              hover:shadow-[0_6px_25px_rgba(147,51,234,0.4)]
              hover:-translate-y-1
              active:scale-95
              transition-all duration-300
            "
          >
            Let's Talk
          </a>
        </nav>

        {/* ================= SHARED HERO SECTION ================= */}

        <section
          id="home"
          className="
            max-w-7xl mx-auto min-h-[calc(100vh-90px)]
            px-4 lg:px-8
            grid grid-cols-1 lg:grid-cols-2
            items-center gap-6 lg:gap-10
            py-4 lg:py-2
          "
        >
          {/* Left content */}
          <div className="order-2 lg:order-1">
            <p className="mb-3 text-lg md:text-xl font-medium text-gray-300 tracking-wide">
              Hi, I&apos;m
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-[100px] font-bold tracking-[-0.06em] leading-none mb-6">
              <span className="typing-name">
                Vivian<span className="text-purple-400">.</span>
              </span>
            </h1>

            {/* MODE TOGGLE */}

            <div
              className="
                inline-flex items-center gap-2
                rounded-full p-1 mb-6
                border border-white/10
                bg-white/[0.045]
                backdrop-blur-xl
                shadow-[0_8px_30px_rgba(0,0,0,0.18)]
              "
            >
              {/* Developer button */}
              <button
                onClick={() => {
                  setMode("developer");
                  setActiveButton("");
                }}
                aria-pressed={!isEditor}
                className={`
                  rounded-full px-6 py-2
                  text-sm font-semibold
                  border
                  transition-all duration-300 ease-out
                  hover:-translate-y-0.5
                  active:scale-95
                  ${
                    !isEditor
                      ? "bg-purple-600 text-white border-purple-400/60 shadow-[0_4px_18px_rgba(147,51,234,0.3)]"
                      : "bg-white/[0.06] text-gray-300 border-white/10 hover:bg-purple-600 hover:text-white hover:border-purple-400/50"
                  }
                `}
              >
                Developer
              </button>

              {/* Editor button */}
              <button
                onClick={() => {
                  setMode("editor");
                  setActiveButton("");
                }}
                aria-pressed={isEditor}
                className={`
                  rounded-full px-6 py-2
                  text-sm font-semibold
                  border
                  transition-all duration-300 ease-out
                  hover:-translate-y-0.5
                  active:scale-95
                  ${
                    isEditor
                      ? "bg-purple-600 text-white border-purple-400/60 shadow-[0_4px_18px_rgba(147,51,234,0.3)]"
                      : "bg-white/[0.06] text-gray-300 border-white/10 hover:bg-purple-600 hover:text-white hover:border-purple-400/50"
                  }
                `}
              >
                Editor
              </button>
            </div>

            {/* Dynamic profile content */}
            <div key={mode} className="mode-content">
              <p className="text-purple-300 text-xs md:text-sm font-bold tracking-[0.22em] mb-3">
                {current.label}
              </p>

              <h2 className="text-3xl md:text-2xl lg:text-[36px] font-bold mb-5 leading-[1.15] tracking-tight max-w-2xl">
                {current.title}
              </h2>

              <p className="text-gray-300/80 text-base md:text-lg leading-8 max-w-xl mb-7">
                {current.description}
              </p>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-2">
                <a
                  href={isEditor ? "#showreel" : "#projects"}
                  onClick={() => setActiveButton("primary")}
                  className={`
                    min-w-[160px] rounded-full px-5 py-2
                    text-center text-sm font-semibold
                    border backdrop-blur-xl
                    shadow-[0_6px_22px_rgba(147,51,234,0.08)]
                    hover:border-purple-400
                    hover:shadow-[0_0_18px_rgba(147,51,234,0.2)]
                    hover:-translate-y-1
                    active:scale-95
                    transition-all duration-300 ease-out
                    ${
                      activeButton === "primary"
                        ? "bg-purple-600 text-white border-purple-400"
                        : "bg-white/[0.055] text-white border-white/20"
                    }
                  `}
                >
                  {current.primary}
                </a>

                <a
                  href={isEditor ? "#works" : "#cv"}
                  onClick={() => setActiveButton("secondary")}
                  className={`
                    min-w-[160px] rounded-full px-5 py-2
                    text-center text-sm font-semibold
                    border backdrop-blur-xl
                    shadow-[0_6px_22px_rgba(147,51,234,0.08)]
                    hover:border-purple-400
                    hover:shadow-[0_0_18px_rgba(147,51,234,0.2)]
                    hover:-translate-y-1
                    active:scale-95
                    transition-all duration-300 ease-out
                    ${
                      activeButton === "secondary"
                        ? "bg-purple-600 text-white border-purple-400"
                        : "bg-white/[0.055] text-white border-white/20"
                    }
                  `}
                >
                  {current.secondary}
                </a>
              </div>
            </div>
          </div>

          {/* Profile image */}
          <div
            className="
    order-1 lg:order-2
    flex justify-center items-center
    lg:translate-x-18 lg:-translate-y-16
    animate-[profileFloat_6s_ease-in-out_infinite]
  "
          >
            <div
              className="
              relative w-72 h-72
              md:w-[420px] md:h-[420px]
              flex items-center justify-center
            "
            >
              {/* Decorative rings */}
              <div className="absolute inset-0 rounded-full border border-purple-500/20 animate-pulse" />
              <div className="absolute inset-5 rounded-full border border-purple-400/30" />
              <div className="absolute inset-10 rounded-full border border-purple-300/20" />

              {/* Profile photograph */}
              <div
                className="
                relative w-56 h-56
                md:w-[340px] md:h-[340px]
                rounded-full overflow-hidden
                border-4 border-purple-400/40
                shadow-[0_0_70px_rgba(151,71,232,0.22)]
              "
              >
                <img
                  src="/profile.jpg"
                  alt="Portfolio profile"
                  className="w-full h-full object-cover object-[center_15%]"
                />

                <div
                  className="
                  absolute inset-0
                  bg-gradient-to-br
                  from-purple-500/10 via-transparent to-blue-500/10
                  pointer-events-none
                "
                />
              </div>

              {/* Decorative orbs */}
              <div className="absolute top-12 right-8 w-4 h-4 rounded-full bg-purple-400 shadow-[0_0_20px_#a855f7]" />

              <div className="absolute bottom-16 left-4 w-3 h-3 rounded-full bg-purple-300 shadow-[0_0_20px_#c084fc]" />
            </div>
          </div>
        </section>

        {/* ================= MODE-SPECIFIC CONTENT ================= */}

        {/* ================= MODE-SPECIFIC CONTENT ================= */}

        {/* ================= MODE-SPECIFIC CONTENT ================= */}

        {isEditor ? (
          <div key="editor" className="mode-content">
            <ScrollReveal>
              <EditorHero />
            </ScrollReveal>

            <ScrollReveal>
              <EditorWorks />
            </ScrollReveal>

            <ScrollReveal>
              <EditorAbout />
            </ScrollReveal>

            <ScrollReveal>
              <EditorContact />
            </ScrollReveal>
          </div>
        ) : (
          <div key="developer" className="mode-content">
            <ScrollReveal>
              <DeveloperAbout />
            </ScrollReveal>

            <ScrollReveal>
              <DeveloperSkills />
            </ScrollReveal>

            <ScrollReveal>
              <DeveloperJourney />
            </ScrollReveal>

            <ScrollReveal>
              <DeveloperProjects />
            </ScrollReveal>

            <ScrollReveal>
              <DeveloperContact />
            </ScrollReveal>
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
