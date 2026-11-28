function EditorContact() {
  const socials = [
    {
      name: "Instagram",
      username: "@editz_with._viv",
      link: "https://www.instagram.com/editz_with._viv",
    },
    {
      name: "TikTok",
      username: "@vee_vian3",
      link: "https://www.tiktok.com/@vee_vian3",
    },
    {
      name: "YouTube",
      username: "Editz with Viv",
      link: "https://www.youtube.com/@Editz_with_viv",
    },
  ];

  return (
    <section
      id="contact"
      className="relative px-4 lg:px-8 pt-12 pb-5 overflow-hidden"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[350px] h-[250px] bg-purple-600/15 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* CONTACT CONTENT */}
        <div className="relative max-w-4xl mx-auto rounded-[24px] border border-white/10 bg-white/[0.025] px-5 py-10 md:px-8 md:py-12 text-center overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent" />

          <p className="text-purple-400 text-[10px] tracking-[0.3em] font-semibold mb-4">
            LET'S WORK TOGETHER
          </p>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight">
            Have a story
            <br />
            worth <span className="text-purple-400">telling?</span>
          </h2>

          <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto leading-7 mt-5">
            Whether it's a creative project, a video editing opportunity or an
            idea you'd like to bring to life, let's make something memorable
            together.
          </p>

          {/* CONTACT BUTTON */}
          <a
            href="mailto:your-email@example.com"
            className="inline-flex items-center gap-3 mt-7 px-6 py-3 rounded-full bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold transition-all duration-300 hover:-translate-y-1 shadow-[0_0_25px_rgba(147,51,234,0.25)]"
          >
            Start a Conversation
            <span className="text-base">↗</span>
          </a>

          <p className="text-white text-[10px] mt-4">
            Available for creative collaborations
          </p>
        </div>

        {/* SOCIAL LINKS */}
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5 py-8">
          <div>
            <p className="text-gray-500 text-[10px] mt-1">
              Video Editor & Visual Creator
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-5">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group text-left"
              >
                <p className="text-gray-400 text-[11px] group-hover:text-purple-400 transition-colors">
                  {social.name} ↗
                </p>
                <p className="text-gray-600 text-[9px] mt-1">
                  {social.username}
                </p>
              </a>
            ))}
          </div>

          <a
            href="#home"
            className="text-gray-400 text-[10px] hover:text-purple-400 transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
}

export default EditorContact;
