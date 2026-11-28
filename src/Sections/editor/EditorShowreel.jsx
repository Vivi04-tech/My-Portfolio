function EditorShowreel() {
  return (
    <section
      id="showreel"
      className="relative px-6 lg:px-12 py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
          <div>
            <p className="text-purple-400 text-xs tracking-[0.3em] font-semibold mb-4">
              FEATURED VIDEO
            </p>

            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
              The Showreel<span className="text-purple-400">.</span>
            </h2>
          </div>

          <p className="text-gray-400 text-sm max-w-sm leading-7">
            A glimpse into my creative world, editing style and visual
            storytelling.
          </p>
        </div>

        <div className="relative group rounded-3xl overflow-hidden border border-white/10 bg-[#201c2b] shadow-2xl">
          <video
            className="w-full aspect-video object-cover"
            controls
            playsInline
            poster="/editor-main.jpg"
          >
            <source src="/showreel.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>
        </div>

        <div className="flex justify-between items-center mt-5 text-xs text-gray-500">
          <span>VIVIAN MOIGE — VIDEO EDITOR</span>
          <span>SHOWREEL 2026</span>
        </div>
      </div>
    </section>
  );
}

export default EditorShowreel;
