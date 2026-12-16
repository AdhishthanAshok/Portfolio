import { ExternalLink, Code2 } from "lucide-react";

const ProjectCard = ({
  img,
  title,
  description,
  skills,
  live_link,
  code_link,
}) => {
  return (
    <div className="w-full max-w-sm h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-colors duration-150 ease-out flex flex-col overflow-hidden">
      <img
        src={img}
        alt={title}
        className="object-cover h-48 w-full border-b border-slate-200 dark:border-slate-800"
      />
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="mb-2 text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-snug">
          {title}
        </h3>
        {description && (
          <p className="mb-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-4">
            {description}
          </p>
        )}
        <p className="mb-5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-auto">
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            Built with:{" "}
          </span>
          {skills}
        </p>
        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          {live_link && (
            <a
              href={live_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 rounded-lg transition-colors duration-150 ease-out"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <a
            href={code_link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-150 ease-out"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>View Code</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
