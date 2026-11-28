const projects = [
  {
    number: "01",
    category: "FINAL YEAR ACADEMIC PROJECT",
    title: "Teaching Practice Placement & Optimization System",
    subtitle: "Intelligent placement. Better coordination. Smarter decisions.",
    description:
      "Designed and developed a web-based system to support the allocation of student teachers to secondary schools in Nyeri County, Kenya. The system uses intelligent matching to support suitable placement decisions based on subject compatibility, school capacity and geographical proximity.",

    technologies: ["React", "Python", "Django", "Database Management"],

    status: "Completed",

    keyFeatures: [
      "Student teacher application management",
      "Intelligent placement matching",
      "Centralized application approval",
      "School information management",
    ],
  },
];

function DeveloperProjects() {
  return (
    <section
      id="projects"
      className="relative py-16 px-6 lg:px-12 overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-purple-600/[0.07] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section heading */}
        <div className="mb-9">
          <p className="text-purple-400 text-xs font-semibold tracking-[0.25em] mb-3">
            SELECTED WORK
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            Featured <span className="text-purple-400">Projects.</span>
          </h2>

          <p className="text-gray-400 mt-3 max-w-xl text-sm leading-6">
            A selection of work demonstrating my academic experience, technical
            interests and ability to develop practical solutions.
          </p>
        </div>

        {/* Project card */}
        <div>
          {projects.map((project) => (
            <article
              key={project.number}
              className="
                relative group
                rounded-2xl
                border border-white/10
                bg-white/[0.045]
                backdrop-blur-xl
                overflow-hidden
                transition-all duration-500
                hover:border-purple-400/40
                hover:bg-white/[0.06]
              "
            >
              {/* Top accent */}
              <div
                className="
                absolute top-0 left-0 w-full h-[2px]
                bg-gradient-to-r
                from-transparent via-purple-500/70 to-transparent
                opacity-60 group-hover:opacity-100
                transition-opacity duration-500
              "
              />

              <div className="p-5 md:p-7 lg:p-8">
                {/* Project header */}
                <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-bold text-white/10">
                      {project.number}
                    </span>

                    <div>
                      <p className="text-purple-400 text-[11px] md:text-xs font-semibold tracking-[0.15em]">
                        {project.category}
                      </p>

                      <p className="text-gray-500 text-xs mt-1">
                        Academic Project
                      </p>
                    </div>
                  </div>

                  <span
                    className="
                    inline-flex items-center gap-2
                    rounded-full px-3 py-1.5
                    text-[11px] font-semibold
                    border border-green-400/20
                    bg-green-400/10
                    text-green-300
                  "
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    {project.status}
                  </span>
                </div>

                {/* Project introduction */}
                <div className="max-w-3xl">
                  <p className="text-purple-300 text-xs font-medium mb-3">
                    {project.subtitle}
                  </p>

                  <h3
                    className="
                    text-2xl md:text-3xl
                    font-bold leading-tight
                    mb-4
                  "
                  >
                    {project.title}
                  </h3>

                  <p
                    className="
                    text-gray-300/80
                    leading-7 text-sm
                    max-w-3xl
                  "
                  >
                    {project.description}
                  </p>
                </div>

                {/* Key features */}
                <div className="mt-7 pt-6 border-t border-white/10">
                  <h4 className="text-white text-sm font-semibold mb-4">
                    Key Features
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 max-w-3xl">
                    {project.keyFeatures.map((feature) => (
                      <div key={feature} className="flex items-center gap-2.5">
                        <span
                          className="
                          flex-shrink-0
                          w-4 h-4 rounded-full
                          flex items-center justify-center
                          bg-purple-500/15
                          text-purple-400 text-[10px]
                        "
                        >
                          ✓
                        </span>

                        <p className="text-gray-300 text-xs leading-5">
                          {feature}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mt-7 pt-6 border-t border-white/10">
                  <h4 className="text-white text-sm font-semibold mb-4">
                    Technologies & Tools
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="
                          rounded-full px-3.5 py-2
                          text-[11px] font-medium
                          text-gray-200
                          border border-white/10
                          bg-white/[0.05]
                          hover:border-purple-400/40
                          hover:bg-purple-500/10
                          transition-all duration-300
                        "
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DeveloperProjects;
