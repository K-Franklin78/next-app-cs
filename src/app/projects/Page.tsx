import ProjectCard from "../../components/ProjectCard";

export const metadata = { title: "Projects – Next Portfolio" };

const projects = [
  {
    id: "p1",
    title: "Project One",
    description:
      "Brief description of what this project does and the tech stack.",
    image: "/projects/proj1.jpg",
    url: "https://example.com/project-1",
    tags: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    id: "p2",
    title: "Project Two",
    description: "Another great build with a clear value proposition.",
    image: "/projects/proj2.jpg",
    url: "https://example.com/project-2",
    tags: ["React", "API", "Vercel"],
  },
];

export default function ProjectsPage() {
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">Projects</h1>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}
