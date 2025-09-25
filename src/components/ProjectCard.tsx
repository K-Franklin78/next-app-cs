import Image from "next/image";

type Project = {
  title: string;
  description: string;
  image: string;
  url?: string;
  tags?: string[];
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <Image
        src={project.image}
        width={800}
        height={500}
        alt={project.title}
        className="h-44 w-full object-cover"
      />
      <div className="space-y-2 p-4">
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <p className="text-sm text-neutral-700">{project.description}</p>
        {project.tags && (
          <ul className="flex flex-wrap gap-2 pt-1">
            {project.tags.map((t) => (
              <li
                key={t}
                className="rounded bg-neutral-100 px-2 py-0.5 text-xs text-neutral-700">
                {t}
              </li>
            ))}
          </ul>
        )}
        {project.url && (
          <a
            className="inline-block rounded bg-neutral-900 px-3 py-1 text-sm text-white"
            href={project.url}
            target="_blank">
            View project
          </a>
        )}
      </div>
    </article>
  );
}
