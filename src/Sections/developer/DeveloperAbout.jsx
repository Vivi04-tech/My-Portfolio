function DeveloperAbout() {
  return (
    <section id="about" className="relative py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <div className="mb-12">
          <p className="text-purple-400 text-sm font-semibold tracking-[0.25em] mb-3">
            GET TO KNOW ME
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-purple-400">Me.</span>
          </h2>
        </div>

        {/* About content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Introduction */}
          <div>
            <h3 className="text-2xl font-semibold mb-5">
              An IT Graduate passionate about technology and innovation.
            </h3>

            <p className="text-gray-300/80 leading-8 mb-5">
              I am an Information Technology graduate from Karatina University
              with an interest in developing digital solutions that address
              real-world challenges.
            </p>

            <p className="text-gray-300/80 leading-8">
              My experience includes working on web-based systems, system design
              and technology-driven projects. I enjoy learning new technologies,
              solving problems and turning ideas into practical solutions.
            </p>
          </div>

          {/* Professional information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.045] backdrop-blur-xl p-6">
              <p className="text-purple-400 text-sm mb-2">Education</p>
              <h4 className="text-white font-semibold">
                BSc Information Technology
              </h4>
              <p className="text-gray-400 text-sm mt-2">Karatina University</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.045] backdrop-blur-xl p-6">
              <p className="text-purple-400 text-sm mb-2">Focus</p>
              <h4 className="text-white font-semibold">
                Software & Web Development
              </h4>
              <p className="text-gray-400 text-sm mt-2">Digital solutions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DeveloperAbout;
