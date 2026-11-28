const journey = [
  {
    number: "01",
    period: "Academic Background",
    title: "Bachelor of Science in Information Technology",
    organization: "Karatina University",
    type: "Education",
    description:
      "Successfully completed a Bachelor of Science in Information Technology, building an academic foundation in computing, information systems, software development and emerging technologies.",
  },
  {
    number: "02",
    period: "Final Year Academic Project",
    title: "Teaching Practice Placement & Optimization System",
    organization: "Karatina University | Academic Project",
    type: "Featured Project",
    description:
      "Designed and developed a web-based system to support teaching practice placement in secondary schools across Nyeri County, Kenya. The system applies an intelligent matching approach using subject compatibility, school capacity and geographical proximity to support placement decisions.",
  },
];

function DeveloperJourney() {
  return (
    <section
      id="journey"
      className="relative py-24 px-6 lg:px-12 overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute left-0 top-1/3 w-72 h-72 rounded-full bg-purple-600/[0.07] blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section heading */}
        <div className="mb-16">
          <p className="text-purple-400 text-xs md:text-sm font-semibold tracking-[0.25em] mb-4">
            EXPERIENCE & BACKGROUND
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            My Professional <span className="text-purple-400">Journey.</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl leading-8">
            My educational foundation and academic work have shaped my interest
            in technology, problem-solving and developing practical digital
            solutions.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-6xl mx-auto">
          {/* Central timeline line on desktop */}
          <div
            className="
            hidden md:block
            absolute left-1/2 top-4 bottom-4
            w-px -translate-x-1/2
            bg-gradient-to-b
            from-purple-400/70
            via-purple-500/40
            to-transparent
          "
          />

          {/* Left timeline line on mobile */}
          <div
            className="
            md:hidden
            absolute left-[9px] top-4 bottom-4
            w-px
            bg-gradient-to-b
            from-purple-400/70
            via-purple-500/40
            to-transparent
          "
          />

          <div className="space-y-12 md:space-y-16">
            {journey.map((item, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={item.number}
                  className="relative grid grid-cols-[20px_1fr] md:grid-cols-[1fr_40px_1fr] items-center gap-5 md:gap-0"
                >
                  {/* Left card */}
                  <div
                    className={`
                    ${isLeft ? "block" : "hidden"}
                    md:col-start-1
                  `}
                  >
                    <JourneyCard item={item} />
                  </div>

                  {/* Timeline marker */}
                  <div
                    className="
                    col-start-1 row-start-1
                    md:col-start-2
                    flex justify-center items-center
                    z-10
                  "
                  >
                    <div
                      className="
                      w-5 h-5 rounded-full
                      bg-[#15141B]
                      border-[5px] border-purple-500
                      shadow-[0_0_18px_rgba(168,85,247,0.4)]
                    "
                    />
                  </div>

                  {/* Right card / mobile card */}
                  <div
                    className="
                    col-start-2 row-start-1
                    md:col-start-3
                  "
                  >
                    <div
                      className={`
                      ${isLeft ? "md:hidden" : "block"}
                    `}
                    >
                      <JourneyCard item={item} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function JourneyCard({ item }) {
  return (
    <article
      className="
      relative rounded-3xl
      border border-white/10
      bg-white/[0.04]
      backdrop-blur-xl
      p-6 md:p-8
      transition-all duration-300
      hover:border-purple-400/40
      hover:bg-white/[0.06]
      hover:-translate-y-1
    "
    >
      {/* Card header */}
      <div className="flex flex-wrap justify-between items-center gap-3 mb-7">
        <span className="text-3xl font-bold text-purple-400/30">
          {item.number}
        </span>

        <span
          className="
          rounded-full px-3 py-2
          text-xs font-medium
          text-purple-300
          border border-purple-400/20
          bg-purple-500/[0.08]
        "
        >
          {item.type}
        </span>
      </div>

      {/* Period */}
      <p className="text-purple-300 text-sm font-semibold mb-3">
        {item.period}
      </p>

      {/* Title */}
      <h3
        className="
        text-xl md:text-2xl
        font-bold text-white
        leading-snug mb-4
      "
      >
        {item.title}
      </h3>

      {/* Organization */}
      <p className="text-gray-500 text-xs md:text-sm mb-5">
        {item.organization}
      </p>

      {/* Description */}
      <p
        className="
        text-gray-300/75
        text-sm leading-7
      "
      >
        {item.description}
      </p>
    </article>
  );
}

export default DeveloperJourney;
