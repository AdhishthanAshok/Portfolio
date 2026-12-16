import { ExternalLink } from "lucide-react";

const ExperienceCard = ({
  companyName,
  role = "Software Engineer",
  period,
  workDetails,
  companyUrl,
}) => {
  return (
    <div className="w-full max-w-4xl mx-auto my-6 group">
      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-colors duration-150 ease-out">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 mb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              <a
                href={companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-150 ease-out"
              >
                {companyName}
                <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 opacity-60 group-hover:opacity-100 transition-opacity duration-150 ease-out" />
              </a>
            </h3>
            {period && (
              <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                {period}
              </p>
            )}
          </div>

          <span className="inline-block w-fit px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
            {role}
          </span>
        </div>

        <div className="space-y-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          {workDetails.map((detail, index) => (
            <div key={index} className="flex items-start gap-3">
              <span className="text-indigo-600 dark:text-indigo-400 font-bold mt-1">
                ▹
              </span>
              <div
                dangerouslySetInnerHTML={{ __html: detail }}
                className="leading-relaxed"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
