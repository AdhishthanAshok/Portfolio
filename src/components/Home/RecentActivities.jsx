import { ExternalLink, Award, GraduationCap, DollarSign } from "lucide-react";

const ActivityCard = ({ title, description, links, icon: Icon }) => (
  <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-colors duration-150 ease-out group">
    <div className="flex gap-5">
      <div className="hidden sm:flex h-12 w-12 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 items-center justify-center flex-shrink-0">
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 space-y-2.5">
        <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-snug">
          {title}
        </h3>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
          {description}
        </p>
        <div className="flex flex-wrap gap-4 pt-1">
          {links.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              <span>{link.label}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const RecentActivities = () => {
  const activities = [
    {
      title: "Blockchain Research Publication",
      description:
        "Published 'Decentralized File Sharing using Blockchain' at OTCON 4.0; now officially live in IEEE Xplore.",
      icon: Award,
      links: [
        {
          label: "View Paper",
          url: "https://ieeexplore.ieee.org/document/11070915",
        },
        {
          label: "View Certificate",
          url: "https://drive.google.com/file/d/1vOiAuzf1cjIsuejtULYPw86dBrkDcwrr/view",
        },
      ],
    },
    {
      title: "Honors Degree Graduation",
      description:
        "Graduated with B.Tech Honors in Information Technology, specializing in core computing principles.",
      icon: GraduationCap,
      links: [
        {
          label: "View Certificate",
          url: "https://drive.google.com/file/d/1ul-6Qc254aVrbWeRvkv1y6SIRwJpXUKh/view",
        },
      ],
    },
    {
      title: "Project Acquisition & Lead Role",
      description:
        "Successfully sold 'Vroom Calling' to Course Compass (Ed-Tech Startup). Appointed as Backend Lead for scalability.",
      icon: DollarSign,
      links: [
        {
          label: "GitHub Repo",
          url: "https://github.com/AdhishthanAshok/Vroom",
        },
      ],
    },
  ];

  return (
    <section className="w-full max-w-4xl mt-16">
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-8 text-center">
        Recent <span className="text-indigo-600 dark:text-indigo-400">Achievements</span>
      </h2>
      <div className="grid grid-cols-1 gap-5">
        {activities.map((act, idx) => (
          <ActivityCard key={idx} {...act} />
        ))}
      </div>
    </section>
  );
};

export default RecentActivities;
