const projects = [
  {
    title: "E-Commerce Website",
    description:
      "Responsive e-commerce frontend built using React and Tailwind CSS.",
    tech: ["React", "Tailwind", "JavaScript"],
    github: "#",
    live: "#",
  },
  {
    title: "Task Management App",
    description:
      "MERN stack CRUD application with authentication and task management.",
    tech: ["MongoDB", "Express", "React", "Node"],
    github: "#",
    live: "#",
  },
  {
    title: "Weather App",
    description:
      "Weather forecasting app using API integration and dynamic search.",
    tech: ["React", "API", "CSS"],
    github: "#",
    live: "#",
  },
];

function Projects() {
  return (
    <section className="py-20 px-6">
      <h2 className="text-4xl font-bold mb-10">Projects</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="border p-6 rounded-xl shadow">
            <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>

            <p className="text-gray-600 mb-4">{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="bg-black text-white px-3 py-1 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <a href={project.github}>GitHub</a>
              <a href={project.live}>Live Demo</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;