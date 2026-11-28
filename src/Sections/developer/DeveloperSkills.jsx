const skillCategories = [
  {
    title: "Frontend Development",
    description: "Building user interfaces and responsive websites.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    title: "Backend & Database",
    description: "Developing application logic and managing data.",
    skills: ["Python", "Django", "Database Management"],
  },
  {
    title: "Tools & Technologies",
    description: "Tools used in development and project management.",
    skills: ["VS Code", "Git", "GitHub", "XAMPP"],
  },
  {
    title: "IT & System Design",
    description: "Planning, analysing and developing digital solutions.",
    skills: ["System Analysis", "UI/UX Design", "System Design"],
  },
];

function DeveloperSkills() {
  return (
    <section id="skills" className="relative py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <div className="mb-12">
          <p className="text-purple-400 text-sm font-semibold tracking-[0.25em] mb-3">
            WHAT I WORK WITH
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Technical <span className="text-purple-400">Skills.</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl leading-7">
            Technologies, tools and technical areas I have explored through my
            academic work and personal projects.
          </p>
        </div>

        {/* Skill categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="
                rounded-2xl p-7
                border border-white/10
                bg-white/[0.045]
                backdrop-blur-xl
                hover:border-purple-400/50
                hover:bg-white/[0.065]
                transition-all duration-300
              "
            >
              <h3 className="text-xl font-semibold mb-3">{category.title}</h3>

              <p className="text-gray-400 text-sm leading-6 mb-6">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="
                      rounded-full px-4 py-2
                      text-xs font-medium text-gray-200
                      border border-white/10
                      bg-white/[0.05]
                    "
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DeveloperSkills;
