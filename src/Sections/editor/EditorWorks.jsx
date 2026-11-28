import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Shorts Project 01",
    category: "Shorts",
    image: "https://img.youtube.com/vi/f6zj95o2JX0/hqdefault.jpg",
    link: "https://youtube.com/shorts/f6zj95o2JX0",
  },
  {
    id: 2,
    title: "Shorts Project 02",
    category: "Shorts",
    image: "https://img.youtube.com/vi/vGrxVxQvVmw/hqdefault.jpg",
    link: "https://youtube.com/shorts/vGrxVxQvVmw",
  },

  {
    id: 3,
    title: "Client Project 01",
    category: "Client Work",
    image: "/editor-work-3.jpg",
    // link: "https://www.youtube.com/@Editz_with_viv",
  },
];

const filters = ["All", "Shorts", "Client Work"];

function EditorWorks() {
  const [activeFilter, setActiveFilter] = useState("Shorts");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section
      id="works"
      className="relative px-6 lg:px-12 py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* SECTION HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <p className="text-purple-400 text-xs tracking-[0.3em] font-semibold mb-4">
              MY PORTFOLIO
            </p>

            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
              Selected Work
            </h2>

            <p className="text-gray-400 text-sm md:text-base mt-5">
              A collection of cinematic narratives and visual experiments.
            </p>
          </div>

          {/* FILTER TABS */}
          <div className="flex flex-wrap items-center gap-1 p-1.5 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl w-fit">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 md:px-7 py-3 rounded-xl text-xs font-bold tracking-wider transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-white text-black shadow-lg"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {filter.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#201c2b]"
            >
              {/* THUMBNAIL */}
              <img
                src={project.image}
                alt={project.title}
                className="w-70% h-70% object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* DARK OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10 opacity-90 group-hover:opacity-100 transition-opacity duration-500" />

              {/* CATEGORY */}
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-gray-300 text-[10px] font-bold tracking-[0.25em] mb-3">
                  {project.category.toUpperCase()}
                </p>

                <div className="flex items-end justify-between gap-3">
                  <h3 className="text-white text-lg md:text-xl font-bold leading-snug">
                    {project.title}
                  </h3>

                  <span className="text-white text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* YOUTUBE CHANNEL */}
      </div>
    </section>
  );
}

export default EditorWorks;
