function EditorAbout() {
  const tools = [
    {
      name: "CapCut",
      role: "Video Editing",
      mark: "CP",
      color: "from-cyan-400/20 to-purple-500/20",
    },
    {
      name: "After Effects",
      role: "Motion Graphics",
      mark: "Ae",
      color: "from-purple-500/25 to-indigo-500/20",
    },
    {
      name: "Alight Motion",
      role: "Motion Editing",
      mark: "AM",
      color: "from-green-400/20 to-cyan-500/20",
    },
    {
      name: "Topaz Video AI",
      role: "Video Enhancement",
      mark: "T",
      color: "from-blue-500/20 to-purple-500/20",
    },
  ];

  return (
    <>
      {/* ABOUT SECTION */}
      <section
        id="editor-about"
        className="relative px-6 lg:px-12 py-16 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto">
          {/* SECTION INTRO */}
          <div className="flex items-center gap-4 mb-10">
            <span className="w-10 h-px bg-purple-400" />
            <p className="text-purple-400 text-xs font-semibold tracking-[0.35em]">
              BEHIND THE EDITS
            </p>
          </div>

          {/* MAIN EDITORIAL LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-center">
            {/* LEFT - IMAGE */}
            <div className="relative max-w-[400px] mx-auto lg:mx-0 w-full">
              <div className="absolute -inset-6 bg-purple-600/15 blur-[80px] rounded-full" />

              <div className="relative aspect-[4/4.5] rounded-3xl overflow-hidden border border-white/10">
                <img
                  src="/editor-main.jpg"
                  alt="Vivian's creative portfolio"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5">
                  <p className="text-white/60 text-[9px] tracking-[0.3em] mb-2">
                    THE CREATIVE MIND
                  </p>
                  <p className="text-white text-xl font-semibold">
                    Vivian Moige.
                  </p>
                </div>
              </div>

              {/* FLOATING LABEL */}
              <div className="absolute -bottom-4 -right-3 md:-right-5 bg-[#211d2b] border border-white/10 rounded-xl px-4 py-3 shadow-xl">
                <p className="text-purple-400 text-xl font-bold">V.</p>
                <p className="text-gray-400 text-[10px] mt-1">
                  Editor & Visual Creator
                </p>
              </div>

              <div className="absolute -top-4 -left-4 w-16 h-16 border-t border-l border-purple-400/50 rounded-tl-3xl pointer-events-none" />
            </div>

            {/* RIGHT - ABOUT TEXT */}
            <div className="relative z-10">
              <p className="text-gray-500 text-xs tracking-[0.25em] font-semibold mb-4">
                A LITTLE ABOUT ME
              </p>

              <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-[1.08] tracking-tight">
                I turn
                <br />
                moments into
                <br />
                <span className="text-purple-400">stories.</span>
              </h2>

              <div className="w-14 h-1 bg-purple-500 rounded-full mt-6 mb-6" />

              <p className="text-gray-200 text-sm md:text-base leading-7 max-w-xl">
                I'm a video editor and visual creator drawn to the art of visual
                storytelling. I enjoy taking raw ideas and shaping them into
                engaging experiences through thoughtful editing, rhythm and
                creative direction.
              </p>

              <p className="text-gray-400 text-sm leading-7 mt-4 max-w-xl">
                From short-form content to cinematic visuals, my focus is on
                creating edits that do more than look good — they communicate an
                idea, capture a feeling and hold attention.
              </p>

              {/* SPECIALTIES */}
              <div className="flex flex-wrap gap-2 mt-6">
                {[
                  "Video Editing",
                  "Visual Storytelling",
                  "Creative Direction",
                ].map((item) => (
                  <span
                    key={item}
                    className="px-3 py-2 rounded-full border border-white/10 bg-white/[0.04] text-gray-300 text-[11px]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDITING TOOLS SECTION */}
      <section className="px-3 lg:px-12 pb-20">
        <div className="max-w-6xl mx-auto border-t border-white/10 pt-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <p className="text-white text-md font-bold tracking-[0.3em] mb-2">
                MY CREATIVE TOOLKIT TOOLS
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="group rounded-2xl border border-white/10 bg-white/[0.025] p-5 hover:bg-white/[0.06] hover:border-purple-400/40 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.color} border border-white/10 flex items-center justify-center text-white font-bold text-lg group-hover:scale-105 transition-transform`}
                >
                  {tool.mark}
                </div>

                <h4 className="text-white font-semibold text-sm mt-5">
                  {tool.name}
                </h4>

                <p className="text-gray-500 text-xs mt-2">{tool.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default EditorAbout;
