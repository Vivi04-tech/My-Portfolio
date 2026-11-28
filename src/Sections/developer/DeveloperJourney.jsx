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
      className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-12 overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute left-0 top-1/3 w-72 h-72 rounded-full bg-purple-600/[0.07] blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section heading */}
        <div className="mb-12 md:mb-16">
          <p className="text-purple-400 text-xs md:text-sm font-semibold tracking-[0.2em] mb-4">
            EXPERIENCE & BACKGROUND
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            My Professional <span className="text-purple-400">Journey.</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl text-sm sm:text-base leading-7 sm:leading-8">
            My educational foundation and academic work have shaped my interest
            in technology, problem-solving and developing practical digital
            solutions.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-6xl mx-auto">
          {/* Timeline line */}
          <div
            className="
              absolute left-[10px] md:left-1/2
              top-3 bottom-3
              w-px md:-translate-x-1/2
              bg-gradient-to-b
              from-purple-400/70
              via-purple-500/40
              to-transparent
            "
          />

          <div className="space-y-8 md:space-y-16">
            {journey.map((item, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={item.number}
                  className="
                    relative
                    grid grid-cols-[22px_minmax(0,1fr)]
                    md:grid-cols-[1fr_40px_1fr]
                    gap-3 md:gap-0
                    items-start md:items-center
                  "
                >
                  {/* Left card - desktop */}
                  <div
                    className={`
                      hidden md:block
                      md:col-start-1
                      ${isLeft ? "" : "md:invisible"}
                    `}
                  >
                    {isLeft && <JourneyCard item={item} />}
                  </div>

                  {/* Timeline marker */}
                  <div
                    className="
                      col-start-1 row-start-1
                      md:col-start-2
                      flex justify-center
                      pt-5 md:pt-0
                      z-10
                    "
                  >
                    <div
                      className="
                      w-5 h-5 shrink-0 rounded-full
                      bg-[#15141B]
                      border-[5px] border-purple-500
                      shadow-[0_0_18px_rgba(168,85,247,0.4)]
                    "
                    />
                  </div>

                  {/* Right card - desktop / all cards on mobile */}
                  <div
                    className="
                      col-start-2 row-start-1
                      md:col-start-3
                      min-w-0
                    "
                  >
                    <div className={isLeft ? "md:hidden" : ""}>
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
        w-full min-w-0
        rounded-2xl md:rounded-3xl
        border border-white/10
        bg-white/[0.04]
        backdrop-blur-xl
        p-5 sm:p-6 md:p-8
        transition-all duration-300
        hover:border-purple-400/40
        hover:bg-white/[0.06]
        md:hover:-translate-y-1
      "
    >
      {/* Card header */}
      <div className="flex flex-wrap justify-between items-center gap-3 mb-5 md:mb-7">
        <span className="text-3xl font-bold text-purple-400/30">
          {item.number}
        </span>

        <span
          className="
          rounded-full px-3 py-1.5
          text-[10px] sm:text-xs font-medium
          text-purple-300
          border border-purple-400/20
          bg-purple-500/[0.08]
        "
        >
          {item.type}
        </span>
      </div>

      {/* Period */}
      <p className="text-purple-300 text-xs sm:text-sm font-semibold mb-3">
        {item.period}
      </p>

      {/* Title */}
      <h3
        className="
        text-lg sm:text-xl md:text-2xl
        font-bold text-white
        leading-snug mb-3 sm:mb-4
        break-words
      "
      >
        {item.title}
      </h3>

      {/* Organization */}
      <p className="text-gray-500 text-xs sm:text-sm mb-4 sm:mb-5">
        {item.organization}
      </p>

      {/* Description */}
      <p
        className="
        text-gray-300/75
        text-xs sm:text-sm
        leading-6 sm:leading-7
      "
      >
        {item.description}
      </p>
    </article>
  );
}

export default DeveloperJourney;
