import ExperienceCard from "../components/Experience/ExperienceCard";
import { currentExperience, previousExperiences } from "../Constants/Experience";

const Experience = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 px-4 py-14 sm:py-20 transition-colors duration-200 ease-out">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Professional{" "}
            <span className="text-indigo-600 dark:text-indigo-400">Experience</span>
          </h1>
          <div className="h-1 w-20 bg-indigo-600 dark:bg-indigo-500 mx-auto rounded-full mt-4" />
        </div>

        <div className="flex items-center gap-4 mb-8">
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
            Current Role
          </h2>
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        </div>

        <ExperienceCard {...currentExperience} />

        <div className="flex items-center gap-4 mt-16 mb-8">
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            Previous Roles
          </h2>
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        </div>

        <div className="space-y-6">
          {previousExperiences.map((exp, index) => (
            <ExperienceCard key={index} {...exp} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
